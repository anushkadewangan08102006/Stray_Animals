/**
 * StrayRescue Business Logic Services
 */

const GeoService = {
    getCurrentPosition: () => {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject('Geolocation is not supported by your browser');
            } else {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        resolve({
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        });
                    },
                    (error) => {
                        reject('Unable to retrieve your location');
                    }
                );
            }
        });
    },

    // Haversine formula to calculate distance in km
    calculateDistance: (lat1, lon1, lat2, lon2) => {
        const R = 6371; // Radius of the earth in km
        const dLat = GeoService.deg2rad(lat2 - lat1);
        const dLon = GeoService.deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(GeoService.deg2rad(lat1)) * Math.cos(GeoService.deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const d = R * c; // Distance in km
        return parseFloat(d.toFixed(1));
    },

    deg2rad: (deg) => {
        return deg * (Math.PI / 180);
    },

    findNearestCenters: (userLat, userLng, centers) => {
        const centersWithDist = centers.map(center => {
            const dist = GeoService.calculateDistance(userLat, userLng, center.location.lat, center.location.lng);
            return { ...center, distance: dist };
        });

        // Sort by distance and return top 3
        return centersWithDist.sort((a, b) => a.distance - b.distance).slice(0, 3);
    }
};

const NotificationService = {
    show: (message, type = 'info') => {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        let icon = 'info';
        if (type === 'success') icon = 'check_circle';
        if (type === 'error') icon = 'error_outline';

        toast.innerHTML = `
            <div class="flex items-center gap-sm">
                <span class="material-icons">${icon}</span>
                <span>${message}</span>
            </div>
        `;

        container.appendChild(toast);

        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
};
