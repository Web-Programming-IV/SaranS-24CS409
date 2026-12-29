
import { useEffect, useState } from 'react';
import API from '../services/api';

function PatientList() {
    const [patients, setPatients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchPatients = async () => {
        try {
            const response = await API.get('/patients');
            setPatients(response.data);
            setError('');
        } catch (err) {
            setError('Unable to fetch patient records.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPatients();
    }, []);

    if (loading) {
        return <p>Loading patient records...</p>;
    }

    return (
        <div>
            <h2>Patient Records</h2>

            {error && <p style={{ color: 'red' }}>{error}</p>}

            {!error && patients.length === 0 && (
                <p>No patient records found.</p>
            )}

            {patients.length > 0 && (
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Phone</th>
                            <th>Disease</th>
                            <th>Admission Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {patients.map((patient) => (
                            <tr key={patient._id}>
                                <td>{patient.name}</td>
                                <td>{patient.age}</td>
                                <td>{patient.gender}</td>
                                <td>{patient.phone}</td>
                                <td>{patient.disease}</td>
                                <td>
                                    {new Date(
                                        patient.admissionDate
                                    ).toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default PatientList;

