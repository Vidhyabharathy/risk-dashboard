import * as XLSX from 'xlsx';

export const processWorkbook = (workbook) => {
  // Parse sheets
  const vaptData = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
  const assetData = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[1]]);
  const nistData = XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[2]] || []);

  // Normalize risk values (trim + lowercase)
  const normalizedVaptData = vaptData.map(row => ({
    ...row,
    Risk: (row.Risk || 'Low').toString().trim().toLowerCase() // Default to 'Low' if missing
  }));

  // Initialize vulnerabilities with all possible risks (case-insensitive)
  const vulnerabilities = { critical: 0, high: 0, medium: 0, low: 0 };

  // Create asset map with normalized hostnames
  const assetMap = Object.fromEntries(
    assetData.map(asset => [asset.Asset_Hostname?.toString().trim(), asset])
  );

  const functionRisks = {};
  const topRisks = [];

  // Process each vulnerability
  normalizedVaptData.forEach(row => {
    const risk = row.Risk;
    const hostName = row.Host_Name?.toString().trim();

    // Count vulnerabilities (case-insensitive)
    switch (risk) {
      case 'critical': vulnerabilities.critical++; break;
      case 'high': vulnerabilities.high++; break;
      case 'medium': vulnerabilities.medium++; break;
      default: vulnerabilities.low++; // Catch-all for unknown/low
    }

    // Map to assets
    const asset = assetMap[hostName];
    if (!asset) return;

    // Initialize function risks if not exists
    const businessFunction = asset.Business_Function || 'Uncategorized';
    if (!functionRisks[businessFunction]) {
      functionRisks[businessFunction] = {
        criticalCount: 0,
        highCount: 0,
        mediumCount: 0,
        lowCount: 0,
        revenue: asset.Daily_Revenue_Impact || 0
      };
    }

    // Increment function-specific counts
    switch (risk) {
      case 'critical': functionRisks[businessFunction].criticalCount++; break;
      case 'high': functionRisks[businessFunction].highCount++; break;
      case 'medium': functionRisks[businessFunction].mediumCount++; break;
      default: functionRisks[businessFunction].lowCount++;
    }

    // Track top risks
    if (risk === 'critical' || risk === 'high') {
      topRisks.push({
        ...row,
        businessFunction,
        dailyRevenue: asset.Daily_Revenue_Impact,
        compliance: asset.Compliance_Scope
      });
    }
  });

  // Format function risks with calculated metrics
  const formattedFunctionRisks = Object.entries(functionRisks).map(([name, stats]) => ({
    function: name,
    ...stats,
    vulnCount: stats.criticalCount + stats.highCount + stats.mediumCount + stats.lowCount,
    riskScore: stats.criticalCount * 10 + stats.highCount * 5 + stats.mediumCount * 2 + stats.lowCount
  }));

  // Calculate overall risk metrics
  const totalVulns = Object.values(vulnerabilities).reduce((a, b) => a + b, 0);
  const weightedRisk = vulnerabilities.critical * 1.0 + 
                       vulnerabilities.high * 0.75 + 
                       vulnerabilities.medium * 0.5 + 
                       vulnerabilities.low * 0.25;
  const vulnRiskFactor = totalVulns > 0 ? weightedRisk / totalVulns : 0;

  // NIST maturity calculation
  let nistMaturityPct = 0;
  if (nistData.length > 0) {
    const totalScore = nistData.reduce((sum, row) => sum + (Number(row.Score) || 0), 0);
    nistMaturityPct = Math.round((totalScore / (nistData.length * 5)) * 100);
  }

  // Critical asset exposure
  const exposedAssets = new Set(
    normalizedVaptData
      .filter(row => row.Risk === 'critical' || row.Risk === 'high')
      .map(row => row.Host_Name?.toString().trim())
  );
  const criticalExposure = assetData.length > 0 
    ? Math.round((exposedAssets.size / assetData.length) * 100) 
    : 0;

  // Compliance scores (static example - replace with dynamic if available)
  const complianceScores = [
    { label: 'SOX', value: 86 },
    { label: 'PCI-DSS', value: 72 },
    { label: 'GDPR', value: 54 },
    { label: 'HIPAA', value: 78 },
    { label: 'ISO27001', value: 90 },
    { label: 'SOC2', value: 43 }
  ];

  return {
    vulnerabilities: [
      { Risk: 'Critical', Count: vulnerabilities.critical },
      { Risk: 'High', Count: vulnerabilities.high },
      { Risk: 'Medium', Count: vulnerabilities.medium },
      { Risk: 'Low', Count: vulnerabilities.low }
    ],
    functionRisks: formattedFunctionRisks,
    topRisks: topRisks.sort((a, b) => (b.CVSS_Score || 0) - (a.CVSS_Score || 0)),
    complianceScores,
    metrics: {
      overallRiskScore: Math.round(((100 - nistMaturityPct) / 100) * vulnRiskFactor * 100),
      nistMaturityPct,
      criticalExposure,
      avgCompliance: Math.round(complianceScores.reduce((a, b) => a + b.value, 0) / complianceScores.length)
    }
  };
};