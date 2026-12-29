export interface ProjectFileItem {
  id: string;
  filename: string;
  relativePath?: string;
  originalFileName: string;
  filePath: string;
  mimeType: string;
  fileSizeBytes: number;
  uploadedBy?: string;
  uploadedByEmail?: string;
  courseCode?: string;
  title?: string;
  createdAt?: string;
  source?: 'static' | 'blob';
}

export interface ProjectFilesResponse {
  files: ProjectFileItem[];
  folderCounts?: Record<string, number>;
  storageDirectory?: string;
}

/**
 * Fetches course files from /api/files (Express server or Netlify Functions),
 * falling back to the build-time static /files-manifest.json if the API endpoint
 * is temporarily unreachable.
 */
export async function fetchProjectFiles(): Promise<ProjectFilesResponse> {
  try {
    const resp = await fetch('/api/files', { headers: { Accept: 'application/json' } });
    const contentType = resp.headers.get('content-type') || '';
    if (resp.ok && contentType.includes('application/json')) {
      const data = (await resp.json()) as ProjectFilesResponse;
      if (Array.isArray(data.files)) return data;
    }
  } catch {
    // fall through to static manifest
  }

  try {
    const fallback = await fetch('/files-manifest.json', {
      headers: { Accept: 'application/json' },
    });
    const contentType = fallback.headers.get('content-type') || '';
    if (fallback.ok && contentType.includes('application/json')) {
      const data = (await fallback.json()) as ProjectFilesResponse;
      if (Array.isArray(data.files)) return data;
    }
  } catch {
    // return empty catalog
  }

  return { files: [] };
}
