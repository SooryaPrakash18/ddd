import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CricketTeamCRUD = () => {
  const [teams, setTeams] = useState([]);
  const [formData, setFormData] = useState({ name: '', coach: '', captain: '' });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/cricketTeams');
      setTeams(response.data);
    } catch (err) {
      setMessage('Failed to fetch teams');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/cricketTeams/${editingId}`, formData);
        setMessage('Team updated successfully');
      } else {
        await axios.post('http://localhost:5000/api/cricketTeams', formData);
        setMessage('Team added successfully');
      }
      setFormData({ name: '', coach: '', captain: '' });
      setEditingId(null);
      fetchTeams();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (team) => {
    setFormData({ name: team.name, coach: team.coach, captain: team.captain });
    setEditingId(team._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cricketTeams/${id}`);
      setMessage('Team deleted successfully');
      fetchTeams();
    } catch (err) {
      setMessage('Failed to delete team');
    }
  };

  return (
    <div className="container">
      <h2 className="page-title">Cricket Team Management</h2>
      {message && <p className="message">{message}</p>}
      <div className="form-container">
        <h3>{editingId ? 'Edit Team' : 'Add Team'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Team Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label htmlFor="coach">Coach</label>
            <input
              type="text"
              id="coach"
              value={formData.coach}
              onChange={(e) => setFormData({ ...formData, coach: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="form-group">
            <label htmlFor="captain">Captain</label>
            <input
              type="text"
              id="captain"
              value={formData.captain}
              onChange={(e) => setFormData({ ...formData, captain: e.target.value })}
              className="input-field"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            {editingId ? 'Update' : 'Add'} Team
          </button>
        </form>
      </div>
      <div className="table-container">
        <h3>Team List</h3>
        <table>
          <thead>
            <tr>
              <th>Team Name</th>
              <th>Coach</th>
              <th>Captain</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team) => (
              <tr key={team._id}>
                <td>{team.name}</td>
                <td>{team.coach}</td>
                <td>{team.captain}</td>
                <td>
                  <button className="btn btn-edit" onClick={() => handleEdit(team)}>
                    Edit
                  </button>
                  <button className="btn btn-delete" onClick={() => handleDelete(team._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CricketTeamCRUD;