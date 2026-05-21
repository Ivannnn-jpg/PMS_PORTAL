import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfileService, resolvePhotoUrl } from '../../shared/services/profile.service';
import { AuthService } from '../../shared/services/auth.service';
import { UserProfile } from '../../shared/models/user-profile.model';

@Component({
  selector: 'app-account-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss']
})
export class AccountSettingsComponent implements OnInit {
  @ViewChild('photoInput') photoInput!: ElementRef<HTMLInputElement>;

  editMode = false;
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'danger' = 'success';
  isSaving = false;

  // Photo
  avatarUrl: string | null = null;
  isUploadingPhoto = false;
  isRemovingPhoto  = false;

  user = {
    first_name: '',
    middle_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    address: '',
    license_number: '',
    specialty: '',
  };

  passwordData = {
    current: '',
    new: '',
    confirm: ''
  };

  preferences = {
    emailNotifications: true,
    pushNotifications: false,
    smsReminders: true
  };

  isChangingPassword = false;

  constructor(
    private router: Router,
    private profileService: ProfileService,
    private authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.profileService.profile$.subscribe(p => {
      if (p) this.populateForm(p);
    });
    this.profileService.avatar$.subscribe(url => {
      this.avatarUrl = url;
    });
    if (!this.profileService.snapshot) {
      this.profileService.load().subscribe();
    } else {
      this.populateForm(this.profileService.snapshot);
    }
  }

  private populateForm(p: UserProfile): void {
    this.user = {
      first_name: p.first_name ?? '',
      middle_name: p.middle_name ?? '',
      last_name: p.last_name ?? '',
      email: p.email ?? '',
      phone_number: p.phone_number ?? '',
      address: p.address ?? '',
      license_number: p.license_number ?? '',
      specialty: p.specialty ?? '',
    };
  }

  get displayName(): string {
    return [this.user.first_name, this.user.middle_name, this.user.last_name].filter(Boolean).join(' ');
  }

  get initials(): string {
    const f = this.user.first_name?.[0] ?? '';
    const l = this.user.last_name?.[0] ?? '';
    return (f + l).toUpperCase() || '?';
  }

  goBack(): void {
    this.router.navigate(['./member-profile']);
  }

  saveProfile(): void {
    if (!this.editMode) {
      this.editMode = true;
      return;
    }
    this.isSaving = true;
    const payload = {
      first_name: this.user.first_name.trim(),
      middle_name: this.user.middle_name.trim() || null,
      last_name: this.user.last_name.trim(),
      phone_number: this.user.phone_number.trim() || null,
      address: this.user.address.trim() || null,
      license_number: this.user.license_number.trim() || null,
      specialty: this.user.specialty.trim() || null,
    };

    this.profileService.update(payload).subscribe({
      next: () => {
        this.isSaving = false;
        this.editMode = false;
        this.showMessage('Profile updated successfully', 'success');
      },
      error: () => {
        this.isSaving = false;
        this.showMessage('Failed to update profile. Please try again.', 'danger');
      }
    });
  }

  cancelEdit(): void {
    const snapshot = this.profileService.snapshot;
    if (snapshot) this.populateForm(snapshot);
    this.editMode = false;
  }

  changePassword(): void {
    if (!this.passwordData.current) {
      this.showMessage('Current password is required', 'danger');
      return;
    }
    if (this.passwordData.new !== this.passwordData.confirm) {
      this.showMessage('New passwords do not match', 'danger');
      return;
    }
    if (this.passwordData.new.length < 8) {
      this.showMessage('Password must be at least 8 characters', 'danger');
      return;
    }
    this.isChangingPassword = true;
    this.authService.changePassword(this.passwordData.current, this.passwordData.new).subscribe({
      next: () => {
        this.isChangingPassword = false;
        this.showMessage('Password updated successfully', 'success');
        this.passwordData = { current: '', new: '', confirm: '' };
      },
      error: (err) => {
        this.isChangingPassword = false;
        this.showMessage(err.error?.message || 'Failed to update password', 'danger');
      }
    });
  }

  savePreferences(): void {
    this.showMessage('Preferences saved', 'success');
  }

  requestAccountDeletion(): void {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      this.showMessage('Account deletion requested. You will be logged out.', 'danger');
      setTimeout(() => this.router.navigate(['/auth/login']), 2000);
    }
  }

  triggerPhotoSelect(): void {
    this.photoInput.nativeElement.click();
  }

  onPhotoSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      this.showMessage('Only JPG, PNG, or WebP images are allowed.', 'danger');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.showMessage('Image must be under 5 MB.', 'danger');
      return;
    }

    // Local preview immediately (guard against overwriting once upload resolves)
    let uploadDone = false;
    const reader = new FileReader();
    reader.onload = e => {
      if (!uploadDone) this.avatarUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);

    this.isUploadingPhoto = true;
    this.profileService.uploadAvatar(file).subscribe({
      next: () => {
        uploadDone = true;
        this.isUploadingPhoto = false;
        // _avatar is already updated by the service tap; avatar$ subscription keeps avatarUrl in sync
        this.showMessage('Photo updated successfully', 'success');
        this.photoInput.nativeElement.value = '';
      },
      error: () => {
        uploadDone = true;
        this.isUploadingPhoto = false;
        this.showMessage('Failed to upload photo. Please try again.', 'danger');
        this.photoInput.nativeElement.value = '';
      },
    });
  }

  removePhoto(): void {
    if (!this.avatarUrl) return;
    this.isRemovingPhoto = true;
    this.profileService.removeAvatar().subscribe({
      next: (res) => {
        this.isRemovingPhoto = false;
        this.profileService.setLocalAvatar(null, res.data.user_id);
        this.avatarUrl = null;
        this.showMessage('Photo removed', 'success');
      },
      error: () => {
        this.isRemovingPhoto = false;
        this.showMessage('Failed to remove photo.', 'danger');
      },
    });
  }

  private showMessage(msg: string, type: 'success' | 'danger' = 'success'): void {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => { this.showToast = false; }, 3000);
  }
}