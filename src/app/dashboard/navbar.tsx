"use client";

import React, { useEffect } from "react";
import { signOut } from "next-auth/react";
import { clearSignedInCookie, markSignedInCookie } from "@/lib/auth-hint";
import styles from "./dashboard.module.css";

interface NavbarProps {
  userEmail: string;
  userName?: string | null;
}

export default function DashboardNavbar({ userEmail, userName }: NavbarProps) {
  const displayName = userName || userEmail;

  useEffect(() => {
    markSignedInCookie();
  }, []);

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <a className={styles.navLogo} href="/">
          <img
            src="/assets/images/img_a38993e738.webp"
            height={32}
            width={32}
            alt="Video Saver for Skool Logo"
          />
          <span>Video Saver for Skool</span>
        </a>
        <div className={styles.navLinks}>
          <a href="/dashboard" className={styles.navLinkActive}>Dashboard</a>
          <a href="/blog" className={styles.navLink}>Blog</a>
        </div>
        <div className={styles.navUser}>
          <span className={styles.userEmail} title={userEmail}>
            {displayName}
          </span>
          <button
            onClick={() => {
              clearSignedInCookie();
              signOut({ callbackUrl: "/" });
            }}
            className={styles.logoutBtn}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
