
import { useState } from 'react';
import PatientList from './components/PatientList';
import AddPatient from './components/AddPatient';
import './App.css';

function App() {
    const [refresh, setRefresh] = useState(0);

    const refreshPatients = () => {
        setRefresh((prev) => prev + 1);
    };

    return (
        <div className="app">
            <header>
                <h1>Hospital Management System</h1>
                <p>Patient Records Management</p>
            </header>

            <main>
                <AddPatient onPatientAdded={refreshPatients} />

                <hr />

                <PatientList key={refresh} />
            </main>
        </div>
    );
}

export default App;
