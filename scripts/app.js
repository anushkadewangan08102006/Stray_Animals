/**
 * StrayRescue Main Application Logic
 */

const app = {
    state: {
        currentUser: null, // 'rc_1', 'rc_2' etc for demo
        currentView: 'home'
    },

    init: () => {
        app.router('home');
        // Check if user is logged in (simulated)
        const storedUser = localStorage.getItem('strayRescue_currentUser');
        if (storedUser) app.state.currentUser = JSON.parse(storedUser);

        app.updateNav();
    },

    router: (route) => {
        app.state.currentView = route;
        const main = document.getElementById('app');

        // Hide mobile menu if open
        const navLinks = document.getElementById('navLinks');
        navLinks.classList.remove('active');

        switch (route) {
            case 'home':
                const template = document.getElementById('view-home');
                main.innerHTML = template.innerHTML;
                View.renderHomeStats();
                break;

            case 'report':
                main.innerHTML = `
                    <div class="container" style="max-width: 600px;">
                        <h2 class="text-center mb-4">Report an Emergency</h2>
                        <div class="card">
                            <form id="reportForm" onsubmit="event.preventDefault(); app.handlers.submitReport()">
                                <div class="form-group">
                                    <label class="form-label">Photo of Animal</label>
                                    <div class="image-preview-area" onclick="document.getElementById('imgInput').click()">
                                        <span id="previewText" class="text-light flex flex-col items-center">
                                            <span class="material-icons" style="font-size: 48px">add_a_photo</span>
                                            Click to Upload
                                        </span>
                                        <img id="previewImg" class="hidden" style="max-height: 100%; max-width: 100%">
                                    </div>
                                    <input type="file" id="imgInput" class="hidden" accept="image/*" onchange="app.handlers.handleImageUpload(this)">
                                </div>
                                
                                <div class="form-group">
                                    <button type="button" class="btn btn-outline btn-block flex items-center justify-center gap-sm" onclick="app.handlers.getLocation()">
                                        <span class="material-icons">my_location</span> Use My Current Location
                                    </button>
                                    <input type="text" id="locInput" class="form-input mt-2" placeholder="Or enter manual address" required>
                                    <input type="hidden" id="latInput">
                                    <input type="hidden" id="lngInput">
                                </div>

                                <div class="grid grid-cols-2 gap-md">
                                    <div class="form-group">
                                        <label class="form-label">Animal Type</label>
                                        <select id="typeInput" class="form-select">
                                            <option>Dog</option>
                                            <option>Cat</option>
                                            <option>Bird</option>
                                            <option>Cow</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Urgency</label>
                                        <select id="urgencyInput" class="form-select text-accent" style="font-weight: bold;">
                                            <option value="Critical">Critical</option>
                                            <option value="High">High</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Low">Low</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label class="form-label">Condition Description</label>
                                    <textarea id="descInput" class="form-textarea" placeholder="Describe the injury or situation..."></textarea>
                                </div>

                                <button type="submit" class="btn btn-accent btn-block btn-lg">SUBMIT REPORT</button>
                            </form>
                        </div>
                    </div>
                `;
                break;

            case 'dashboard':
                if (!app.state.currentUser) {
                    main.innerHTML = `
                        <div class="container text-center" style="max-width: 400px; padding-top: 50px;">
                            <span class="material-icons text-primary" style="font-size: 64px">lock</span>
                            <h2>Rescue Partner Login</h2>
                            <p class="mb-4">Access the rescue coordination dashboard.</p>
                            <div class="card text-left">
                                <div class="form-group">
                                    <label class="form-label">Center ID (try 'rc_1')</label>
                                    <input type="text" id="loginId" class="form-input" value="rc_1">
                                </div>
                                <button class="btn btn-primary btn-block" onclick="app.handlers.login()">Login</button>
                            </div>
                        </div>
                    `;
                    return;
                }

                // Show Dashboard
                const reports = db.getReports();
                // Filter logic could go here based on currentUser location, for now show all

                main.innerHTML = `
                    <div class="flex justify-between items-center mb-4">
                        <h2>Rescue Dashboard</h2>
                        <div class="flex gap-sm items-center">
                            <span>Welcome, ${app.state.currentUser.name}</span>
                            <button class="btn btn-outline btn-sm" onclick="app.handlers.logout()">Logout</button>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 gap-md">
                        ${View.renderDashboardReports(reports)}
                    </div>
                `;
                break;

            case 'funds':
                main.innerHTML = `
                    <div class="text-center mb-5">
                        <h2>Support Our Heroes</h2>
                        <p class="text-light">Directly fund rescue teams to help them buy food, medicine, and equipment.</p>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
                        ${View.renderFundingList()}
                    </div>
                `;
                break;

            case 'join':
                main.innerHTML = `
                     <div class="container text-center" style="max-width: 600px;">
                        <h2>Join the Rescue Network</h2>
                        <p>Register your organization to receive alerts and funding.</p>
                        <div class="card mt-4">
                            <p class="text-light p-4">Registration form placeholder. <br>(Feature implemented in next sprint)</p>
                            <button class="btn btn-primary" onclick="app.router('home')">Back Home</button>
                        </div>
                     </div>
                `;
                break;
        }
        window.scrollTo(0, 0);
        app.updateNav();
    },

    toggleMenu: () => {
        const nav = document.getElementById('navLinks');
        nav.classList.toggle('active');
    },

    updateNav: () => {
        // Highlight active link logic if needed
    },

    handlers: {
        handleImageUpload: (input) => {
            if (input.files && input.files[0]) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    document.getElementById('previewImg').src = e.target.result;
                    document.getElementById('previewImg').classList.remove('hidden');
                    document.getElementById('previewText').classList.add('hidden');
                };
                reader.readAsDataURL(input.files[0]);
            }
        },

        getLocation: async () => {
            const btn = document.querySelector('button[onclick="app.handlers.getLocation()"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Locating...';
            btn.disabled = true;

            try {
                const pos = await GeoService.getCurrentPosition();
                document.getElementById('latInput').value = pos.lat;
                document.getElementById('lngInput').value = pos.lng;
                document.getElementById('locInput').value = `${pos.lat.toFixed(4)}, ${pos.lng.toFixed(4)}`;
                NotificationService.show('Location detected successfully', 'success');
            } catch (err) {
                NotificationService.show(err, 'error');
            } finally {
                btn.innerHTML = originalText;
                btn.disabled = false;
            }
        },

        submitReport: () => {
            const type = document.getElementById('typeInput').value;
            const urgency = document.getElementById('urgencyInput').value;
            const condition = document.getElementById('descInput').value;
            const address = document.getElementById('locInput').value;
            const lat = document.getElementById('latInput').value;
            const lng = document.getElementById('lngInput').value;
            const imageSrc = document.getElementById('previewImg').src;

            // Validation
            if (!address) {
                NotificationService.show('Please provide a location', 'error');
                return;
            }
            if (!condition) {
                NotificationService.show('Please describe the condition', 'error');
                return;
            }

            const report = {
                animalType: type,
                urgency: urgency,
                condition: condition,
                locationAddress: address,
                location: { lat: lat, lng: lng },
                image: imageSrc.includes('base64') ? imageSrc : null // Only save if actually uploaded
            };

            // Calculate nearest centers (Mock logic for now as we just save global report)
            // In a real app we would notify specific centers here.

            db.addReport(report);

            // Simulate Finding Help UI
            const main = document.getElementById('app');
            main.innerHTML = `
                <div class="text-center section fade-in">
                    <span class="material-icons text-primary" style="font-size: 80px">check_circle</span>
                    <h2 class="mt-2">Report Submitted!</h2>
                    <p class="text-light">We have notified 3 rescue centers near your location.</p>
                    <div class="card mt-4 inline-block text-left" style="max-width: 400px">
                        <h4>What happens next?</h4>
                        <ul class="list-disc pl-5 mt-2 text-sm text-light">
                            <li>Nearby teams are reviewing your report</li>
                            <li>You can track the status in real-time</li>
                            <li>Please stay nearby if safe to do so</li>
                        </ul>
                    </div>
                    <div class="mt-4">
                        <button class="btn btn-primary" onclick="app.router('home')">Return Home</button>
                    </div>
                </div>
            `;
        },

        login: () => {
            const id = document.getElementById('loginId').value;
            const centers = db.getCenters();
            const center = centers.find(c => c.id === id);

            if (center) {
                app.state.currentUser = center;
                localStorage.setItem('strayRescue_currentUser', JSON.stringify(center));
                NotificationService.show(`Welcome back, ${center.name}`, 'success');
                app.router('dashboard');
            } else {
                NotificationService.show('Invalid Center ID', 'error');
            }
        },

        logout: () => {
            app.state.currentUser = null;
            localStorage.removeItem('strayRescue_currentUser');
            app.router('home');
        },

        acceptRescue: (reportId) => {
            if (confirm('Are you sure you want to accept this rescue task?')) {
                db.updateReportStatus(reportId, 'SOLVED', app.state.currentUser.id);
                // Also increment rescue count for center
                // This would be more complex in real app, but for demo:
                const centers = db.getCenters();
                const centerIdx = centers.findIndex(c => c.id === app.state.currentUser.id);
                centers[centerIdx].animalsRescued++;
                localStorage.setItem('strayRescue_centers', JSON.stringify(centers));

                NotificationService.show('Rescue Accepted! Status updated.', 'success');
                app.router('dashboard'); // re-render
            }
        },

        openDonateModal: (id, name) => {
            const amount = prompt(`Enter amount to donate to ${name}:`, '50');
            if (amount && !isNaN(amount)) {
                db.updateCenterFunding(id, parseInt(amount));
                NotificationService.show(`Thank you! $${amount} donated to ${name}.`, 'success');
                app.router('funds'); // Re-render to show progress
            } else if (amount) {
                NotificationService.show('Invalid amount', 'error');
            }
        }
    }
};

// Start App
document.addEventListener('DOMContentLoaded', app.init);
