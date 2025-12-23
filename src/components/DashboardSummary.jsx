import React from 'react';

const DashboardSummary = () => {
  // Data array for cleaner code
  const bookings = [
    { id: 'RST-20391', type: 'Restaurant', dest: 'Lucerne, Switzerland', date: '15 Oct 2025', pax: 20, amt: '₹56,000', status: 'Confirmed' },
    { id: 'RST-20391', type: 'Restaurant', dest: 'Lucerne, Switzerland', date: '15 Oct 2025', pax: 20, amt: '₹56,000', status: 'Pending' },
    { id: 'RST-20391', type: 'Restaurant', dest: 'Lucerne, Switzerland', date: '15 Oct 2025', pax: 20, amt: '₹56,000', status: 'Cancelled' },
    { id: 'RST-20391', type: 'Restaurant', dest: 'Lucerne, Switzerland', date: '15 Oct 2025', pax: 20, amt: '₹56,000', status: 'Confirmed' },
    { id: 'RST-20391', type: 'Restaurant', dest: 'Lucerne, Switzerland', date: '15 Oct 2025', pax: 20, amt: '₹56,000', status: 'Confirmed' },
  ];

  return (
    <div className="dashboard-section container-fluid">
      <div className="row">
        
        {/* LEFT COLUMN: Bookings Table */}
        <div className="col-lg-8 mb-4 mb-lg-0">
          <div className="bookings-card">
            <div className="d-flex justify-content-between align-items-center">
              <h5>Recent Bookings Summary</h5>
              <a href="#" className="view-all-link">View All</a>
            </div>

            <div className="table-responsive">
              <table className="table table-borderless">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Service Type</th>
                    <th>Destination</th>
                    <th>Date</th>
                    <th>Pax</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((item, index) => (
                    <tr key={index}>
                      <td>{item.id}</td>
                      <td>{item.type}</td>
                      <td>{item.dest}</td>
                      <td style={{ whiteSpace: 'nowrap' }}>{item.date}</td>
                      <td>{item.pax}</td>
                      <td><strong>{item.amt}</strong></td>
                      <td>
                        <span className={`status-${item.status.toLowerCase()}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Notifications */}
        <div className="col-lg-4">
          <h5>Notifications</h5>
          <div className="notifications-list">
            
            {/* Notification 1 */}
            <div className="notification-item">
              <p>
                Your restaurant booking <strong>RST-20391 (Premium Buffet Dinner, Lucerne)</strong> has been confirmed.
              </p>
              <p className="notif-date">29 Oct 2025</p>
            </div>

            {/* Notification 2 */}
            <div className="notification-item">
              <p>
                Your Guide Booking GDE-11882 (Zurich) is pending confirmation. Voucher will be available within 24 hours.
              </p>
              <p className="notif-date">29 Oct 2025</p>
            </div>

            {/* Notification 3 */}
            <div className="notification-item">
              <p>
                Refund of ₹4,800 for Sightseeing ST-77210 (Mt. Jungfrau) has been processed successfully.
              </p>
              <p className="notif-date">29 Oct 2025</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardSummary;