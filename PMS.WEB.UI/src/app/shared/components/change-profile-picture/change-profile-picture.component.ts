import {
  Component, Input, Output, EventEmitter,
  ViewChild, ElementRef, HostListener
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfileService, avatarKey, resolvePhotoUrl } from '../../services/profile.service';

const MAX_PX = 320;
const JPEG_QUALITY = 0.88;

@Component({
  selector: 'app-change-profile-picture',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './change-profile-picture.component.html',
  styleUrl: './change-profile-picture.component.scss',
})
export class ChangeProfilePictureComponent {
  @Input() currentUrl: string | null = null;
  @Input() initials = '?';
  @Input() userId: number | null = null;
  @Output() closed = new EventEmitter<void>();
  @Output() saved  = new EventEmitter<string | null>();

  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>;

  previewUrl: string | null = null;
  selectedFile: File | null = null;
  isDragging = false;
  isSaving = false;
  errorMsg = '';

  constructor(private profileService: ProfileService) {}

  /* ── File selection ── */
  openPicker(): void { this.fileInputRef.nativeElement.click(); }

  onFileSelected(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.loadPreview(file);
  }

  onDragOver(e: DragEvent): void { e.preventDefault(); this.isDragging = true; }
  onDragLeave(): void { this.isDragging = false; }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.isDragging = false;
    const file = e.dataTransfer?.files?.[0];
    if (file) this.loadPreview(file);
  }

  private loadPreview(file: File): void {
    this.errorMsg = '';
    if (!file.type.startsWith('image/')) {
      this.errorMsg = 'Please select an image file (JPG, PNG, or WebP).';
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      this.errorMsg = 'Image must be smaller than 10 MB.';
      return;
    }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = ev => (this.previewUrl = ev.target?.result as string);
    reader.readAsDataURL(file);
  }

  clearSelection(): void {
    this.previewUrl = null;
    this.selectedFile = null;
    this.errorMsg = '';
    this.fileInputRef.nativeElement.value = '';
  }

  /* ── Save: resize on canvas → upload to API → cache URL ── */
  save(): void {
    if (!this.selectedFile || this.isSaving) return;
    this.isSaving = true;
    this.errorMsg = '';

    const img = new Image();
    img.onload = () => {
      const ratio = Math.min(MAX_PX / img.width, MAX_PX / img.height, 1);
      const w = Math.round(img.width * ratio);
      const h = Math.round(img.height * ratio);

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);

      canvas.toBlob((blob) => {
        if (!blob) {
          this.isSaving = false;
          this.errorMsg = 'Could not process image. Please try again.';
          return;
        }

        const file = new File([blob], 'avatar.jpg', { type: 'image/jpeg' });
        this.profileService.uploadAvatar(file).subscribe({
          next: (res) => {
            const fullUrl = resolvePhotoUrl(res.data?.photo_url) ?? null;
            // Cache in localStorage for fast subsequent loads
            if (fullUrl) {
              if (this.userId) localStorage.setItem(avatarKey(this.userId), fullUrl);
              localStorage.setItem('pms_avatar', fullUrl);
            }
            this.profileService.setLocalAvatar(fullUrl, this.userId ?? undefined);
            this.isSaving = false;
            this.saved.emit(fullUrl);
            this.closed.emit();
          },
          error: () => {
            this.isSaving = false;
            this.errorMsg = 'Upload failed. Please try again.';
          },
        });
      }, 'image/jpeg', JPEG_QUALITY);
    };
    img.onerror = () => {
      this.isSaving = false;
      this.errorMsg = 'Could not read the image. Please try a different file.';
    };
    img.src = this.previewUrl!;
  }

  /* ── Remove ── */
  remove(): void {
    this.profileService.removeAvatar().subscribe({
      next: () => this.clearAvatar(),
      error: () => this.clearAvatar(), // clear locally even if API fails
    });
  }

  private clearAvatar(): void {
    if (this.userId) localStorage.removeItem(avatarKey(this.userId));
    localStorage.removeItem('pms_avatar');
    this.profileService.setLocalAvatar(null, this.userId ?? undefined);
    this.saved.emit(null);
    this.closed.emit();
  }

  /* ── Close on Escape ── */
  @HostListener('document:keydown.escape')
  close(): void { if (!this.isSaving) this.closed.emit(); }
}
