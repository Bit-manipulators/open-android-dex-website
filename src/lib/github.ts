import { GitHubRelease, CategorizedAssets } from "@/types/github";

export const GITHUB_OWNER = "Bit-manipulators";
export const GITHUB_REPO = "open-android-dex";
export const GITHUB_API_BASE = "https://api.github.com";

// Fallback data reflecting official v2.0.3 release if rate-limited or offline
export const FALLBACK_LATEST_RELEASE: GitHubRelease = {
  id: 445344780,
  tag_name: "v2.0.3",
  name: "Open Android DeX v2.0.3",
  published_at: "2026-11-14T14:17:47Z",
  created_at: "2026-11-14T14:09:51Z",
  html_url: "https://github.com/Bit-manipulators/open-android-dex/releases/tag/v2.0.3",
  prerelease: false,
  draft: false,
  body: `### What's New in v2.0.3
- **Windows Executable & Packaging Fix (Resolves #12)**:
  - Resolved \`open_android_dex.exe\` missing from the Windows Portable ZIP and Setup Installer packages.
  - Fixed MSVC compiler warning flags (\`/WX\`) failing on Windows FFmpeg SDK headers (\`libavutil/common.h\`).
  - Added MSVC warning suppression pragmas and marked FFmpeg include paths as SYSTEM headers.
  - Dynamically initialize and resize SwsContext for video stream decoding on Windows, preventing null pointer issues during initial frame rendering.
- **All v2.0.2 Enhancements Included**:
  - Windows 11 video stream decoding via Windows FFmpeg SDK.
  - Dynamic virtual display & phone screen auto-off for Android < 14 (API < 34).
  - Xiaomi / MIUI / HyperOS and Samsung One UI system app icon extractions.
  - Guarded input injection routing for primary and virtual displays.`,
  assets: [
    {
      id: 747707917,
      name: "Open-Android-DeX-Linux-x86_64.AppImage",
      size: 37816824,
      browser_download_url:
        "https://github.com/Bit-manipulators/open-android-dex/releases/download/v2.0.3/Open-Android-DeX-Linux-x86_64.AppImage",
      content_type: "application/octet-stream",
      download_count: 1,
      digest: "sha256:9277811d9c6c3dccc08ae4658d7babcee779ca9fc96500266888f6187c07783f",
      created_at: "2026-11-14T14:17:37Z",
      updated_at: "2026-11-14T14:17:40Z",
    },
    {
      id: 747707921,
      name: "Open-Android-DeX-Windows-x64-Setup.exe",
      size: 125523853,
      browser_download_url:
        "https://github.com/Bit-manipulators/open-android-dex/releases/download/v2.0.3/Open-Android-DeX-Windows-x64-Setup.exe",
      content_type: "application/x-msdos-program",
      download_count: 1,
      digest: "sha256:664c702bcaccdf59b8d52ce42135d664a33c1343f66514770a0835b5a88b4e36",
      created_at: "2026-11-14T14:17:37Z",
      updated_at: "2026-11-14T14:17:43Z",
    },
    {
      id: 747707920,
      name: "Open-Android-DeX-Windows-x64-Portable.zip",
      size: 124231808,
      browser_download_url:
        "https://github.com/Bit-manipulators/open-android-dex/releases/download/v2.0.3/Open-Android-DeX-Windows-x64-Portable.zip",
      content_type: "application/zip",
      download_count: 1,
      digest: "sha256:cecc519532c74ffbb77ab8e1dcd598e4bc8ea42699af5c9adab8a664708f3db3",
      created_at: "2026-11-14T14:17:37Z",
      updated_at: "2026-11-14T14:17:42Z",
    },
    {
      id: 747707914,
      name: "SHA256SUMS.txt",
      size: 339,
      browser_download_url:
        "https://github.com/Bit-manipulators/open-android-dex/releases/download/v2.0.3/SHA256SUMS.txt",
      content_type: "text/plain",
      download_count: 1,
      created_at: "2026-11-14T14:17:37Z",
      updated_at: "2026-11-14T14:17:38Z",
    },
  ],
};

export async function fetchLatestRelease(): Promise<GitHubRelease | null> {
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "open-android-dex-website",
        },
        cache: "force-cache",
      }
    );

    if (!res.ok) {
      if (res.status === 403 || res.status === 404) {
        return FALLBACK_LATEST_RELEASE;
      }
      return FALLBACK_LATEST_RELEASE;
    }

    const data: GitHubRelease = await res.json();
    return data;
  } catch (error) {
    console.warn("Failed to fetch latest GitHub release, using fallback:", error);
    return FALLBACK_LATEST_RELEASE;
  }
}

export async function fetchAllReleases(limit = 10): Promise<GitHubRelease[]> {
  try {
    const res = await fetch(
      `${GITHUB_API_BASE}/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases?per_page=${limit}`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "open-android-dex-website",
        },
        cache: "force-cache",
      }
    );

    if (!res.ok) {
      return [FALLBACK_LATEST_RELEASE];
    }

    const data: GitHubRelease[] = await res.json();
    return Array.isArray(data) && data.length > 0 ? data : [FALLBACK_LATEST_RELEASE];
  } catch (error) {
    console.warn("Failed to fetch GitHub releases list, using fallback:", error);
    return [FALLBACK_LATEST_RELEASE];
  }
}

export function categorizeReleaseAssets(release: GitHubRelease | null): CategorizedAssets {
  if (!release || !release.assets) {
    return {
      windowsSetup: null,
      windowsPortable: null,
      linuxAppImage: null,
      checksumsAsset: null,
    };
  }

  // Windows Setup: prefer Open-Android-DeX-Windows-x64-Setup.exe or *Setup.exe
  const windowsSetup =
    release.assets.find(
      (a) =>
        a.name.toLowerCase().endsWith(".exe") &&
        a.name.toLowerCase().includes("setup")
    ) ||
    release.assets.find((a) => a.name.toLowerCase().endsWith(".exe")) ||
    null;

  // Windows Portable: prefer Open-Android-DeX-Windows-x64-Portable.zip or *Portable.zip
  const windowsPortable =
    release.assets.find(
      (a) =>
        a.name.toLowerCase().endsWith(".zip") &&
        a.name.toLowerCase().includes("portable")
    ) ||
    release.assets.find((a) => a.name.toLowerCase().endsWith(".zip")) ||
    null;

  // Linux AppImage: prefer Open-Android-DeX-Linux-x86_64.AppImage or *.AppImage
  const linuxAppImage =
    release.assets.find((a) => a.name.endsWith(".AppImage")) || null;

  // Checksums file
  const checksumsAsset =
    release.assets.find((a) =>
      a.name.toLowerCase().includes("sha256")
    ) || null;

  return {
    windowsSetup,
    windowsPortable,
    linuxAppImage,
    checksumsAsset,
  };
}

export function parseChecksumsFromBody(body: string): Record<string, string> {
  const checksums: Record<string, string> = {};
  if (!body) return checksums;

  const lines = body.split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    // Match 64-hex-char hash followed by space and filename
    const match = trimmed.match(/^([a-fA-F0-9]{64})\s+(.+)$/);
    if (match) {
      const hash = match[1];
      const filename = match[2].trim();
      checksums[filename] = hash;
    }
  }

  return checksums;
}

export function formatBytes(bytes: number, decimals = 1): string {
  if (!bytes || bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function formatDate(dateString: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
