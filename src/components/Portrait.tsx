"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";

export default function Portrait() {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <Image
        className={`portrait-photo${loaded ? " portrait-photo-visible" : ""}`}
        src={profile.profileImage}
        alt="Portrait of Osama Khan"
        width={720}
        height={900}
        priority
        unoptimized
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
      />
      {!loaded && <div className="portrait-initials" aria-label="Profile photo placeholder">OK<span>.</span></div>}
    </>
  );
}
