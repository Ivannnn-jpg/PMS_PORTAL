import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../../../shared/services/auth.service';
import { TokenService } from '../../../shared/services/token.service';

interface DocumentRecord {
  id: number;
  user_id: number;
  file_name: string;
  file_path: string;
  file_type: string;
  uploaded_at: string;
}

@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './document-upload.html',
  styleUrls: ['./document-upload.css']
})
export class DocumentUploadComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  private readonly API = 'http://localhost:3000/api/documents';

  // State
  isDragging  = false;
  pendingFile: File | null = null;
  selectedDocType = '';
  uploading   = false;
  loading     = true;
  deletingId: number | null = null;

  // Toast
  toastMessage = '';
  toastType: 'success' | 'error' = 'success';
  private toastTimer: any;

  // Data
  documents: DocumentRecord[] = [];



  docTypes = [
    { key: 'prc',        icon: '🪪', label: 'PRC ID'           },
    { key: 'diploma',    icon: '🎓', label: 'Diploma'           },
    { key: 'ptr',        icon: '📄', label: 'PTR'               },
    { key: 'cert',       icon: '🏅', label: 'Certificate'       },
    { key: 'fellowship', icon: '🔬', label: 'Fellowship Cert.'  },
    { key: 'other',      icon: '📋', label: 'Other'             },
  ];

  uploadSteps = [
    { num: 1, title: 'Select document type',            sub: 'PRC ID / Diploma / PTR / Certificate / Other'       },
    { num: 2, title: 'Take photo or upload file',       sub: 'From phone camera, gallery, or desktop'             },
    { num: 3, title: 'Admin reviews & verifies',        sub: 'Within 2 business days · You\'ll be notified'       },
    { num: 4, title: 'Linked to your profile & QR cert', sub: 'Accessible in Member Spotlight'                    },
  ];

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private tokenService: TokenService
  ) {}

  ngOnInit(): void {
    this.fetchDocuments();
  }

  // ── Helpers ─────────────────────────────────────────────────

  private get authHeaders(): HttpHeaders {
    const token = this.tokenService.get(); // adjust to match your AuthService method
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }

  getFileUrl(filePath: string): string {
    // Backend serves uploads statically at /uploads/<filename>
    const filename = filePath.split(/[\\/]/).pop();
    return `http://localhost:3000/uploads/${filename}`;
  }

  getDocIcon(mimeType: string): string {
    if (mimeType === 'application/pdf') return '📄';
    if (mimeType.startsWith('image/')) return '🖼️';
    return '📋';
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024)               return bytes + ' B';
    if (bytes < 1024 * 1024)        return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }

  isValidFile(file: File): boolean {
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    return allowed.includes(file.type) && file.size <= 10 * 1024 * 1024;
  }

  // ── Fetch ────────────────────────────────────────────────────

  fetchDocuments(): void {
    this.loading = true;
    this.http
      .get<DocumentRecord[]>(`${this.API}/my`, { headers: this.authHeaders })
      .subscribe({
        next: (docs) => {
          this.documents = docs;
          this.loading = false;
        },
        error: () => {
          this.showToast('Failed to load documents.', 'error');
          this.loading = false;
        },
      });
  }

  // ── Drag & Drop ──────────────────────────────────────────────

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(): void {
    this.isDragging = false;
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.isDragging = false;
    const file = e.dataTransfer?.files[0];
    if (file && this.isValidFile(file)) {
      this.pendingFile = file;
    } else {
      this.showToast('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'error');
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file  = input.files?.[0];
    if (file && this.isValidFile(file)) {
      this.pendingFile = file;
    } else if (file) {
      this.showToast('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'error');
    }
    // Reset input so same file can be re-selected after cancel
    input.value = '';
  }

  openCamera(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file && this.isValidFile(file)) this.pendingFile = file;
    };
    input.click();
  }

  chooseFile(): void {
    this.fileInput.nativeElement.click();
  }

  cancelUpload(): void {
    this.pendingFile     = null;
    this.selectedDocType = '';
  }

  // ── Upload ───────────────────────────────────────────────────

  submitDocument(): void {
    if (!this.pendingFile || !this.selectedDocType || this.uploading) return;

    this.uploading = true;

    const formData = new FormData();
    formData.append('file', this.pendingFile);
    // Optionally send the doc type as a field if your backend evolves to use it
    formData.append('doc_type', this.selectedDocType);

    this.http
      .post<{ id: number }>(`${this.API}/upload`, formData, { headers: this.authHeaders })
      .subscribe({
        next: () => {
          this.uploading = false;
          this.cancelUpload();
          this.showToast('Document submitted for verification!', 'success');
          this.fetchDocuments(); // refresh list
        },
        error: (err) => {
          this.uploading = false;
          const msg = err?.error?.message ?? 'Upload failed. Please try again.';
          this.showToast(msg, 'error');
        },
      });
  }

  // ── Delete ───────────────────────────────────────────────────

  deleteDocument(doc: DocumentRecord): void {
    const confirmed = confirm(`Delete "${doc.file_name}"? This cannot be undone.`);
    if (!confirmed) return;

    this.deletingId = doc.id;

    this.http
      .delete(`${this.API}/${doc.id}`, { headers: this.authHeaders })
      .subscribe({
        next: () => {
          this.documents  = this.documents.filter(d => d.id !== doc.id);
          this.deletingId = null;
          this.showToast('Document deleted.', 'error');
        },
        error: (err) => {
          this.deletingId = null;
          const msg = err?.error?.message ?? 'Delete failed. Please try again.';
          this.showToast(msg, 'error');
        },
      });
  }

  // ── Toast ────────────────────────────────────────────────────

  showToast(message: string, type: 'success' | 'error'): void {
    clearTimeout(this.toastTimer);
    this.toastMessage = message;
    this.toastType    = type;
    this.toastTimer   = setTimeout(() => { this.toastMessage = ''; }, 3500);
  }
}