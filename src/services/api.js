export async function getSummary() {
  const res = await fetch("/api/api/snapshots/summary");
  return res.json();
}

export async function getCycles(imei) {
  const res = await fetch(`/api/api/snapshots?imei=${imei}`);
  return res.json();
}

export async function getLatestCycle(imei) {
  const res = await fetch(`/api/api/snapshots/${imei}/latest`);
  return res.json();
}

export async function getCycleDetails(imei, cycle) {
  const res = await fetch(`/api/api/snapshots/${imei}/cycles/${cycle}`);
  return res.json();
}