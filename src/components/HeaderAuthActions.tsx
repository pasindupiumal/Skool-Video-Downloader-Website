"use client";

import React, { useEffect, useState } from "react";
import { CHROME_STORE_URL } from "@/lib/site";
import { hasSignedInCookie } from "@/lib/auth-hint";

/**
 * Header Login/Dashboard + Get It Now buttons that start identical to static
 * SSR/SSG markup for crawlers and signed-out visitors, then swap on mount if
 * the browser holds the lightweight signed-in cookie hint.
 */
export default function HeaderAuthActions() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (hasSignedInCookie()) {
      setSignedIn(true);
    }
  }, []);

  return (
    <div className="header-actions">
      <a
        href={signedIn ? "/dashboard" : "/login"}
        className="button button--secondary button--small"
      >
        {signedIn ? "Dashboard" : "Login"}
      </a>
      <a
        href={signedIn ? "/dashboard" : CHROME_STORE_URL}
        target={signedIn ? undefined : "_blank"}
        rel={signedIn ? undefined : "noopener noreferrer"}
        className="button button--primary button--small"
      >
        Get It Now
      </a>
    </div>
  );
}
