/**
 * Approval lookup by reference (AR-xxx), used by <DraftMarker /> so that a
 * staging marker disappears automatically once its content is approved.
 */
import { capabilities } from "./capabilities";
import { company } from "./company";
import { productCategories } from "./products";
import { principles } from "./responsibility";
import { sectors } from "./sectors";
import { approach, brandIdentity, legalPages, partnershipsContent } from "./site";

const statusByRef = new Map<number, "proposed" | "approved">();
const set = (ref: string, status: "proposed" | "approved") =>
  statusByRef.set(Number(ref.replace("AR-", "")), status);

for (let n = 1; n <= 6; n++) set(`AR-00${n}`, company.status);
// AR-007: company facts. Pending until the registered details are supplied.
set("AR-007", company.legalName && company.registration ? "approved" : "proposed");
set(approach.approvalRef, approach.status);
set(legalPages.approvalRef, legalPages.status);
set(brandIdentity.approvalRef, brandIdentity.status);
for (const ref of partnershipsContent.approvalRefs) set(ref, partnershipsContent.status);
for (const item of [...capabilities, ...sectors, ...productCategories, ...principles]) {
  set(item.approvalRef, item.status);
}

/** Expands "AR-010 to AR-015" or "AR-003" into numbers. */
function expand(ref: string): number[] {
  const nums = [...ref.matchAll(/AR-(\d{3})/g)].map((m) => Number(m[1]));
  if (/\bto\b/.test(ref) && nums.length === 2) {
    return Array.from({ length: nums[1] - nums[0] + 1 }, (_, i) => nums[0] + i);
  }
  return nums;
}

/** True when every reference in the string is approved. Unknown references count as pending. */
export function isApproved(ref: string): boolean {
  const nums = expand(ref);
  return nums.length > 0 && nums.every((n) => statusByRef.get(n) === "approved");
}
