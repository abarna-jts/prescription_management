import React from 'react'

function Sidebar() {
    return (
        <div>
            <div className="sidebar border-end">
                <ul className="sidebar-nav">
                    <li className="nav-item">
                        <a className="nav-link active" href="/#/dashboard">
                            <i className="bi bi-speedometer2 me-2"></i> Dashboard
                        </a>
                    </li>

                    <li className="nav-item">
                        <a className="nav-link" href="/#/prescription_form">
                            <i className="bi bi-file-medical me-2"></i> Prescription Form
                        </a>
                    </li>

                    <li className="nav-item nav-group show">
                        <a className="nav-link nav-group-toggle" href="/#/all_prescription">
                            <i className="bi bi-journal-medical me-2"></i> All Prescription Details
                        </a>
                    </li>

                    <li className="nav-item nav-group show">
                        <a className="nav-link nav-group-toggle" href="#">
                            <i className="bi bi-person-badge me-2"></i> Doctor Details
                        </a>
                    </li>
                </ul>
            </div>

        </div>
    )
}

export default Sidebar
