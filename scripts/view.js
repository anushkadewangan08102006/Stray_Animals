/**
 * StrayRescue View Renderer
 */

const View = {
    renderHomeStats: () => {
        const centers = db.getCenters();
        const reports = db.getReports();
        const solved = reports.filter(r => r.status === 'SOLVED').length;

        const html = `
            <div class="grid grid-cols-3 gap-md text-center">
                <div class="card">
                    <h2 class="text-primary display-4">${solved}</h2>
                    <p class="text-light">Animals Saved</p>
                </div>
                <div class="card">
                    <h2 class="text-secondary display-4">${centers.length}</h2>
                    <p class="text-light">Active Rescue Teams</p>
                </div>
                <div class="card">
                    <h2 class="text-accent display-4">${reports.length}</h2>
                    <p class="text-light">Total Reports</p>
                </div>
            </div>
        `;
        const section = document.getElementById('stats-section');
        if (section) section.innerHTML = html;
    },

    renderFundingList: () => {
        const centers = db.getCenters();
        return centers.map(center => {
            const percent = Math.min(100, (center.fundingCurrent / center.fundingGoal) * 100);
            return `
            <div class="card">
                <div class="flex gap-md items-center card-header">
                    <img src="${center.logo}" alt="${center.name}" class="rounded-full" style="width: 50px; height: 50px; border-radius: 50%;">
                    <div>
                        <h3 class="card-title">${center.name}</h3>
                        <p class="text-sm text-light"><span class="material-icons" style="font-size: 14px">location_on</span> ${center.address}</p>
                    </div>
                </div>
                <div class="card-body">
                    <div class="team-stats">
                        <span>Animals Rescued: <strong>${center.animalsRescued}</strong></span>
                        <span>Goal: $${center.fundingGoal}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar" style="width: ${percent}%"></div>
                    </div>
                    <div class="flex justify-between text-sm mt-2">
                        <span>Raised: $${center.fundingCurrent}</span>
                        <span>${Math.round(percent)}%</span>
                    </div>
                </div>
                <div class="card-footer">
                    <button class="btn btn-primary btn-sm" onclick="app.handlers.openDonateModal('${center.id}', '${center.name}')">Donate Now</button>
                    <button class="btn btn-outline btn-sm" onclick="alert('View Profile feature coming soon')">View Profile</button>
                </div>
            </div>
            `;
        }).join('');
    },

    renderDashboardReports: (reports) => {
        if (reports.length === 0) {
            return '<div class="text-center p-5 text-light">No reports found nearby.</div>';
        }

        return reports.map(report => {
            let statusBadge = 'badge-pending';
            if (report.status === 'SOLVED') statusBadge = 'badge-solved';

            let urgencyBadge = 'badge-low';
            if (report.urgency === 'Critical') urgencyBadge = 'badge-critical';
            else if (report.urgency === 'High') urgencyBadge = 'badge-critical';
            else if (report.urgency === 'Medium') urgencyBadge = 'badge-medium';

            const isPending = report.status === 'PENDING';

            return `
            <div class="card">
                <div class="flex justify-between card-header">
                    <span class="badge ${urgencyBadge}">${report.urgency}</span>
                    <span class="text-sm text-light">${new Date(report.timestamp).toLocaleDateString()}</span>
                </div>
                <div class="card-body">
                    <div class="flex gap-md">
                        <div style="width: 100px; height: 100px; background-color: #eee; border-radius: 4px; overflow: hidden;">
                             ${report.image ? `<img src="${report.image}" style="width:100%; height:100%; object-fit:cover">` : '<div class="flex items-center justify-center h-full"><span class="material-icons text-light">image</span></div>'}
                        </div>
                        <div class="flex-1">
                            <h4 class="mb-1">${report.animalType} - ${report.condition}</h4>
                            <p class="text-sm text-light mb-2"><span class="material-icons" style="font-size: 14px">location_on</span> ${report.locationAddress || 'Unknown Location'}</p>
                            <span class="badge ${statusBadge}">${report.status}</span>
                        </div>
                    </div>
                </div>
                ${isPending ? `
                <div class="card-footer">
                    <button class="btn btn-secondary btn-sm" onclick="app.handlers.acceptRescue('${report.id}')">Accept Rescue</button>
                </div>
                ` : `
                <div class="card-footer">
                    <span class="text-sm text-success flex items-center gap-xs"><span class="material-icons">check_circle</span> Rescue Managed</span>
                </div>
                `}
            </div>
            `;
        }).join('');
    }
};
