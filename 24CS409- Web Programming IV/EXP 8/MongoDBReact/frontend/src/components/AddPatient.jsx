
import { useState } from 'react';
import API from '../services/api';

function AddPatient({ onPatientAdded }) {
    const [patient, setPatient] = useState({
        name: '',
        age: '',
        gender: '',
        phone: '',
        disease: ''
    });

    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setPatient({
            ...patient,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post('/patients', {
                ...patient,
                age: Number(patient.age)
            });

            setMessage('Patient added successfully!');

            setPatient({
                name: '',
                age: '',
                gender: '',
                phone: '',
                disease: ''
            });

            onPatientAdded();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to add patient.'
            );
        }
    };

    return (
        <div>
            <h2>Add New Patient</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Patient Name"
                    value={patient.name}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={patient.age}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <br /><br />

                <select
                    name="gender"
                    value={patient.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <br /><br />

                <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={patient.phone}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="disease"
                    placeholder="Disease"
                    value={patient.disease}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Patient
                </button>
            </form>

            <p>{message}</p>
        </div>
    );
}

export default AddPatient;
