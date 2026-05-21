import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

export interface MyDocument {
  id: number;
  file_name: string;
  file_path: string;
  file_type: string;
  uploaded_at: string;
}

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private base = `${environment.apiUrl}/documents`;

  constructor(private http: HttpClient) {}

  getMyDocuments(): Observable<{ success: boolean; data: MyDocument[] }> {
    return this.http.get<{ success: boolean; data: MyDocument[] }>(`${this.base}/my`);
  }

  upload(file: File, docType: string): Observable<{ success: boolean; message: string; id: number }> {
    const form = new FormData();
    form.append('file', file);
    form.append('doc_type', docType);
    return this.http.post<{ success: boolean; message: string; id: number }>(`${this.base}/upload`, form);
  }

  delete(id: number): Observable<{ success: boolean; message: string }> {
    return this.http.delete<{ success: boolean; message: string }>(`${this.base}/${id}`);
  }

  getFileUrl(filePath: string): string {
    const base = environment.apiUrl.replace('/api', '');
    return `${base}/${filePath}`;
  }
}
