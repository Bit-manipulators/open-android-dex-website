export interface GitHubAsset {
  id: number;
  name: string;
  size: number;
  browser_download_url: string;
  content_type: string;
  download_count: number;
  digest?: string;
  created_at: string;
  updated_at: string;
}

export interface GitHubAuthor {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  published_at: string;
  created_at: string;
  body: string;
  html_url: string;
  prerelease: boolean;
  draft: boolean;
  author?: GitHubAuthor;
  assets: GitHubAsset[];
}

export interface CategorizedAssets {
  windowsSetup: GitHubAsset | null;
  windowsPortable: GitHubAsset | null;
  linuxAppImage: GitHubAsset | null;
  checksumsAsset: GitHubAsset | null;
}
