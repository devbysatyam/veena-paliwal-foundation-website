import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  getDefaultSiteMedia,
  loadGitHubSiteMedia,
  type SiteMedia,
} from "../services/githubImages";

const SiteMediaContext = createContext<SiteMedia>(getDefaultSiteMedia());

export function SiteMediaProvider({ children }: { children: ReactNode }) {
  const [media, setMedia] = useState<SiteMedia>(() => getDefaultSiteMedia());

  useEffect(() => {
    let active = true;
    loadGitHubSiteMedia().then((resolved) => {
      if (active && resolved.uploadedCount > 0) {
        setMedia(resolved);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return <SiteMediaContext.Provider value={media}>{children}</SiteMediaContext.Provider>;
}

export function useSiteMedia(): SiteMedia {
  return useContext(SiteMediaContext);
}
