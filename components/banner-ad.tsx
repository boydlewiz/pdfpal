"use client"

import React, { useState } from "react"

export function BannerAd() {
  const [imgError, setImgError] = useState(false)
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center", background: "transparent", margin: "32px 0 0 0", border: "2px dashed red", minHeight: 100 }}>
      <a href="https://beta.publishers.adsterra.com/referral/Fm4A4cSAaC" rel="nofollow" target="_blank" style={{ display: "block", borderRadius: 12, overflow: "hidden", boxShadow: "0 2px 16px 0 rgba(0,0,0,0.04)" }}>
        <img
          alt="banner"
          src={imgError ? "https://via.placeholder.com/728x90?text=Banner+Test" : "https://landings-cdn.adsterratech.com/referralBanners/png/728%20x%2090%20px.png"}
          style={{ width: 728, height: 90, maxWidth: "100%", display: "block", background: "#18181b" }}
          onError={() => setImgError(true)}
        />
      </a>
    </div>
  )
}
