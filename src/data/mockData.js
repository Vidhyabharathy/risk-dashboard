export const mockData = {
  nistScores: [/* ... */],
  vulnerabilities: [/* ... */],
    complianceScores : [
               { label: 'SOX', value: 86 },      // Green
  { label: 'PCI-DSS', value: 72 },  // Amber
  { label: 'GDPR', value: 54 },     // Red
  { label: 'HIPAA', value: 78 },    // Amber
  { label: 'ISO27001', value: 90 }, // Green
  { label: 'SOC2', value: 43 } 
    ],
  functionRisks: [{
    function: 'Finance',
    riskScore: 245,
    criticalCount: 3,
    highCount: 4,
    mediumCount: 2,
    vulnCount: 9,
    revenue: 620000000
  },
  {
    function: 'IT Security',
    riskScore: 180,
    criticalCount: 2,
    highCount: 3,
    mediumCount: 1,
    vulnCount: 6,
    revenue: 0
  },
  {
    function: 'IT Infrastructure',
    riskScore: 160,
    criticalCount: 2,
    highCount: 2,
    mediumCount: 2,
    vulnCount: 6,
    revenue: 0
  },
  {
    function: 'Sales',
    riskScore: 140,
    criticalCount: 1,
    highCount: 2,
    mediumCount: 2,
    vulnCount: 5,
    revenue: 173375000
  },
  {
    function: 'IT Services',
    riskScore: 120,
    criticalCount: 1,
    highCount: 1,
    mediumCount: 3,
    vulnCount: 5,
    revenue: 91250000
  },
  {
    function: 'IT Development',
    riskScore: 80,
    criticalCount: 0,
    highCount: 1,
    mediumCount: 2,
    vulnCount: 3,
    revenue: 0
  },
  {
    function: 'Human Resources',
    riskScore: 40,
    criticalCount: 0,
    highCount: 1,
    mediumCount: 0,
    vulnCount: 1,
    revenue: 0
  }],
  topRisks: [{
                    hostname: 'FIN-APP-01',
                    vulnerability: 'MS19-MAY: Microsoft Windows RDP BlueKeep',
                    cvss: 9.8,
                    risk: 'Critical',
                    businessFunction: 'Finance',
                    dailyRevenue: 500000,
                    compliance: 'SOX,PCI-DSS'
                },
                {
                    hostname: 'VPN-GW-01',
                    vulnerability: 'Pulse Connect Secure Arbitrary File Read',
                    cvss: 10.0,
                    risk: 'Critical',
                    businessFunction: 'IT Infrastructure',
                    dailyRevenue: 'High',
                    compliance: 'ISO27001,SOC2'
                },
                {
                    hostname: 'CRM-APP-01',
                    vulnerability: 'Apache Struts Remote Code Execution',
                    cvss: 10.0,
                    risk: 'Critical',
                    businessFunction: 'Sales',
                    dailyRevenue: 150000,
                    compliance: 'GDPR,CCPA'
                },
                {
                    hostname: 'LOG-SERVER-01',
                    vulnerability: 'Apache Log4j Remote Code Execution (Log4Shell)',
                    cvss: 10.0,
                    risk: 'Critical',
                    businessFunction: 'IT Security',
                    dailyRevenue: 'High',
                    compliance: 'SOX,HIPAA,PCI-DSS'
                },
                {
                    hostname: 'FW-PERIMETER-01',
                    vulnerability: 'Fortinet FortiOS Path Traversal',
                    cvss: 9.8,
                    risk: 'Critical',
                    businessFunction: 'IT Security',
                    dailyRevenue: 'High',
                    compliance: 'ISO27001,SOC2'
                },
                {
                    hostname: 'ADC-PROD-01',
                    vulnerability: 'Citrix ADC Remote Code Execution',
                    cvss: 9.8,
                    risk: 'Critical',
                    businessFunction: 'IT Infrastructure',
                    dailyRevenue: 'High',
                    compliance: 'PCI-DSS,SOC2'
                },
                {
                    hostname: 'RDP-JUMP-01',
                    vulnerability: 'MS12-020: RDP Remote Code Execution',
                    cvss: 9.3,
                    risk: 'Critical',
                    businessFunction: 'IT Security',
                    dailyRevenue: 'High',
                    compliance: 'SOX,ISO27001'
                },
                {
                    hostname: 'LEGACY-ERP-01',
                    vulnerability: 'MS08-067: Windows Server RPC Vulnerability',
                    cvss: 8.8,
                    risk: 'High',
                    businessFunction: 'Finance',
                    dailyRevenue: 300000,
                    compliance: 'SOX'
                },
                {
                    hostname: 'HR-FILE-01',
                    vulnerability: 'MS17-010: Windows SMB EternalBlue',
                    cvss: 8.1,
                    risk: 'High',
                    businessFunction: 'Human Resources',
                    dailyRevenue: 'High',
                    compliance: 'SOX,GDPR,CCPA'
                },
                {
                    hostname: 'SFTP-EXT-01',
                    vulnerability: 'SSH Weak Ciphers Enabled',
                    cvss: 8.5,
                    risk: 'High',
                    businessFunction: 'IT Services',
                    dailyRevenue: 200000,
                    compliance: 'SOX,HIPAA'
                }],
};
