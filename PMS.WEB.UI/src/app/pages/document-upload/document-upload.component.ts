import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentService, MyDocument } from '../../shared/services/document.service';
import { ToastService } from '../../shared/services/toast.service';

interface DocTypeOption {
  key: string;
  icon: string;
  label: string;
}

@Component({
  selector: 'app-document-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './document-upload.component.html',
  styleUrls: ['./document-upload.component.scss']
})
export class DocumentUploadComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  isLoading = false;
  isDragging = false;
  isUploading = false;
  pendingFile: File | null = null;
  selectedDocType = '';

  docTypes: DocTypeOption[] = [
    { key: 'prc', icon: '🪪', label: 'PRC ID' },
    { key: 'diploma', icon: '🎓', label: 'Diploma' },
    { key: 'ptr', icon: '📄', label: 'PTR' },
    { key: 'cert', icon: '🏅', label: 'Certificate' },
    { key: 'fellowship', icon: '🔬', label: 'Fellowship Cert.' },
    { key: 'other', icon: '📋', label: 'Other' }
  ];

  uploadSteps = [
    { num: 1, title: 'Select document type', sub: 'PRC ID / Diploma / PTR / Certificate / Other' },
    { num: 2, title: 'Take photo or upload file', sub: 'From phone camera, gallery, or desktop' },
    { num: 3, title: 'Admin reviews & verifies', sub: 'Within 2 business days — you\'ll be notified' },
    { num: 4, title: 'Linked to your profile & QR cert', sub: 'Accessible in Member Spotlight' }
  ];

  documents: MyDocument[] = [];

  constructor(
    private documentService: DocumentService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.isLoading = true;
    this.documentService.getMyDocuments().subscribe({
      next: (res) => { this.documents = res.data; this.isLoading = false; },
      error: () => { this.toast.show('Failed to load documents', 'danger'); this.isLoading = false; }
    });
  }

  getFileIcon(fileType: string): string {
    if (fileType === 'application/pdf') return '📄';
    if (fileType?.startsWith('image/')) return '🖼️';
    return '📋';
  }

  getFileFormat(fileType: string): string {
    if (fileType === 'application/pdf') return 'PDF';
    if (fileType === 'image/jpeg' || fileType === 'image/jpg') return 'JPG';
    if (fileType === 'image/png') return 'PNG';
    return fileType?.split('/')[1]?.toUpperCase() ?? 'FILE';
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' });
  }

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
      this.toast.show('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'warning');
    }
  }

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file && this.isValidFile(file)) {
      this.pendingFile = file;
    } else if (file) {
      this.toast.show('Invalid file. Use JPG, PNG, or PDF (max 10MB).', 'warning');
    }
  }

  isValidFile(file: File): boolean {
    const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
    return allowed.includes(file.type) && file.size <= 10 * 1024 * 1024;
  }

  openCamera(): void {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.capture = 'environment';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) this.pendingFile = file;
    };
    input.click();
  }

  chooseFile(): void {
    this.fileInput.nativeElement.click();
  }

  cancelUpload(): void {
    this.pendingFile = null;
    this.selectedDocType = '';
    if (this.fileInput) this.fileInput.nativeElement.value = '';
  }

  submitDocument(): void {
    if (!this.pendingFile || !this.selectedDocType) {
      this.toast.show('Please select a document type and file', 'warning');
      return;
    }
    this.isUploading = true;
    this.documentService.upload(this.pendingFile, this.selectedDocType).subscribe({
      next: () => {
        this.isUploading = false;
        this.cancelUpload();
        this.loadDocuments();
        this.toast.show('Document uploaded — pending admin verification', 'success');
      },
      error: (err) => {
        this.isUploading = false;
        this.toast.show(err.error?.message || 'Upload failed', 'danger');
      }
    });
  }

  viewDocument(doc: MyDocument): void {
    window.open(this.documentService.getFileUrl(doc.file_path), '_blank');
  }

  deleteDocument(doc: MyDocument): void {
    if (!confirm(`Delete "${doc.file_name}"? This cannot be undone.`)) return;
    this.documentService.delete(doc.id).subscribe({
      next: () => {
        this.documents = this.documents.filter(d => d.id !== doc.id);
        this.toast.show('Document deleted', 'success');
      },
      error: () => this.toast.show('Failed to delete document', 'danger')
    });
  }
}
