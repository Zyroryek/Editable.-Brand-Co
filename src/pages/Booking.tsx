import React, { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

/**
 * Legacy `/book` route gracefully preserves all inbound query parameters
 * and routes directly into the redesigned Liquid Glass Contact & Project Inquiry page.
 */
export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const query = searchParams.toString();
    navigate(query ? `/contact?${query}` : "/contact", { replace: true });
  }, [searchParams, navigate]);

  return null;
}
