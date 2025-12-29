/**
 * StrayRescue Data Management
 * Handles LocalStorage persistence and seeding
 */

const SEED_RESCUE_CENTERS = [
    {
        id: 'rc_1',
        name: 'Paws & Hope Foundation',
        location: { lat: 28.6139, lng: 77.2090 }, // Example coords
        address: '123 Peace Lane, Central District',
        phone: '+91 98765 43210',
        animalsRescued: 1240,
        fundingGoal: 50000,
        fundingCurrent: 32500,
        coverageRadius: 10, // km
        logo: 'https://ui-avatars.com/api/?name=Paws+Hope&background=2E8B57&color=fff',
        verified: true
    },
    {
        id: 'rc_2',
        name: 'City Animal Shelter',
        location: { lat: 28.5355, lng: 77.3910 },
        address: '45 Industrial Area, South Sector',
        phone: '+91 88888 77777',
        animalsRescued: 850,
        fundingGoal: 30000,
        fundingCurrent: 28000,
        coverageRadius: 15,
        logo: 'https://ui-avatars.com/api/?name=City+Shelter&background=4682B4&color=fff',
        verified: true
    },
    {
        id: 'rc_3',
        name: 'Avian Rescue Wing',
        location: { lat: 28.7041, lng: 77.1025 },
        address: '88 Sky High Towers, North Wing',
        phone: '+91 99999 11111',
        animalsRescued: 320,
        fundingGoal: 15000,
        fundingCurrent: 4500,
        coverageRadius: 20,
        logo: 'https://ui-avatars.com/api/?name=Avian+Wing&background=FF6347&color=fff',
        verified: true
    }
];

class StorageManager {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem('strayRescue_centers')) {
            localStorage.setItem('strayRescue_centers', JSON.stringify(SEED_RESCUE_CENTERS));
            console.log('Seeded Rescue Centers');
        }
        if (!localStorage.getItem('strayRescue_reports')) {
            localStorage.setItem('strayRescue_reports', JSON.stringify([]));
        }
        if (!localStorage.getItem('strayRescue_donations')) {
            localStorage.setItem('strayRescue_donations', JSON.stringify([]));
        }
    }

    // Centers
    getCenters() {
        return JSON.parse(localStorage.getItem('strayRescue_centers'));
    }

    addCenter(center) {
        const centers = this.getCenters();
        centers.push(center);
        localStorage.setItem('strayRescue_centers', JSON.stringify(centers));
    }
    
    updateCenterFunding(centerId, amount) {
        const centers = this.getCenters();
        const center = centers.find(c => c.id === centerId);
        if (center) {
            center.fundingCurrent = parseInt(center.fundingCurrent) + parseInt(amount);
            localStorage.setItem('strayRescue_centers', JSON.stringify(centers));
            return true;
        }
        return false;
    }

    // Reports
    getReports() {
        return JSON.parse(localStorage.getItem('strayRescue_reports'));
    }

    addReport(report) {
        const reports = this.getReports();
        report.id = 'inc_' + Date.now();
        report.timestamp = new Date().toISOString();
        if (!report.status) report.status = 'PENDING';
        reports.unshift(report); // Add to beginning
        localStorage.setItem('strayRescue_reports', JSON.stringify(reports));
        return report;
    }

    updateReportStatus(reportId, newStatus, centerId = null) {
        const reports = this.getReports();
        const report = reports.find(r => r.id === reportId);
        if (report) {
            report.status = newStatus;
            if (centerId) report.assignedCenterId = centerId;
            localStorage.setItem('strayRescue_reports', JSON.stringify(reports));
            return true;
        }
        return false;
    }
}

const db = new StorageManager();
