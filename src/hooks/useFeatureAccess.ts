import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { FEATURES, FeatureKey } from "@/constants/features";
import { ApiClient } from "@/services/apiClient";

export function useFeatureAccess() {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Public, admin-managed system feature catalog (GET /api/features, no auth
  // required). Presence of 'crop_without_login' here is the live, dynamic
  // signal that admins use to toggle the one feature allowed pre-login —
  // never hardcoded to true.
  const [systemFeatureIds, setSystemFeatureIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    let cancelled = false;
    ApiClient.get('/api/features').then(res => {
      if (cancelled) return;
      if (res.status === 200 && Array.isArray(res.data)) {
        setSystemFeatureIds(new Set(res.data.map((f: any) => f.id)));
      }
    });
    return () => { cancelled = true; };
  }, []);

  const hasAccess = (feature: FeatureKey | string): boolean => {
    if (feature === FEATURES.CROP_WITHOUT_LOGIN) {
      return systemFeatureIds.has(FEATURES.CROP_WITHOUT_LOGIN);
    }

    if (isLoading) return false;

    if (!user) return false;

    // Check plan expiry
    if (user.expiry_date && new Date(user.expiry_date).getTime() < Date.now()) {
      return false;
    }

    // Check permissions object if it exists (as per backend spec)
    if (user.permissions && typeof user.permissions === 'object') {
       if (user.permissions[feature] === true) return true;
       // Also check camelCase variants just in case (e.g. sortCourier for sort_courier)
       const camelCaseFeature = feature.replace(/_([a-z])/g, g => g[1].toUpperCase());
       if (user.permissions[camelCaseFeature] === true) return true;
    }

    // Fallback to features array if permissions object is not used
    if (Array.isArray(user.features)) {
      return user.features.includes(feature);
    }

    // If it's an object instead of array
    if (user.features && typeof user.features === 'object') {
       if ((user.features as Record<string, boolean>)[feature] === true) return true;
    }

    return false;
  };

  const checkAccess = (feature: FeatureKey | string): boolean => {
    if (feature === FEATURES.CROP_WITHOUT_LOGIN && hasAccess(feature)) {
      return true;
    }

    if (isLoading) return false;

    if (!user) {
      toast.error("Please login to use this feature", {
        action: { label: "Login", onClick: () => router.push("/login") },
      });
      return false;
    }

    if (!hasAccess(feature)) {
      setShowUpgradeModal(true);
      return false;
    }

    return true;
  };

  return { checkAccess, hasAccess, showUpgradeModal, setShowUpgradeModal };
}
