import { useState } from 'react';
import './App.css';
import EditableField from './components/EditableField';
import ParticleBackground from './components/ParticleBackground';

function App() {
  const [isEditing, setIsEditing] = useState(false);
  const [portfolioData, setPortfolioData] = useState({
    name: "Nama Anda",
    major: "Jurusan Keahlian Anda",
    university: "Universitas Anda",
    highSchool: "SMA/SMK Anda",
    middleSchool: "SMP Anda",
    hobbies: ["Hobi 1", "Hobi 2", "Hobi 3"],
    skills: ["Skill 1", "Skill 2", "Skill 3"],
  });

  const handleToggleEdit = () => {
    setIsEditing(!isEditing);
  };

  const handleChange = (field) => (e) => {
    setPortfolioData(prevData => ({
      ...prevData,
      [field]: e.target.value
    }));
  };

  const handleListItemChange = (listName, index) => (e) => {
    const newList = [...portfolioData[listName]];
    newList[index] = e.target.value;
    setPortfolioData(prevData => ({
      ...prevData,
      [listName]: newList
    }));
  };

  return (
    <>
      <ParticleBackground />
      <div className="portfolio-container">
        <header>
          <EditableField 
            tag="h1"
            isEditing={isEditing} 
            value={portfolioData.name}
            onChange={handleChange('name')}
          />
          <EditableField 
            tag="p"
            isEditing={isEditing}
            value={portfolioData.major}
            onChange={handleChange('major')}
          />
          <button onClick={handleToggleEdit}>
            {isEditing ? 'Simpan Perubahan' : 'Ubah Data'}
          </button>
        </header>

        <section className="education">
          <h2>Pendidikan</h2>
          <ul>
            <li>Universitas: <EditableField isEditing={isEditing} value={portfolioData.university} onChange={handleChange('university')} /></li>
            <li>SMA/SMK: <EditableField isEditing={isEditing} value={portfolioData.highSchool} onChange={handleChange('highSchool')} /></li>
            <li>SMP: <EditableField isEditing={isEditing} value={portfolioData.middleSchool} onChange={handleChange('middleSchool')} /></li>
          </ul>
        </section>

        <section className="skills">
          <h2>Keahlian</h2>
          <ul>
            {portfolioData.skills.map((skill, index) => (
              <li key={index}>
                <EditableField isEditing={isEditing} value={skill} onChange={handleListItemChange('skills', index)} />
              </li>
            ))}
          </ul>
        </section>

        <section className="hobbies">
          <h2>Hobi</h2>
          <ul>
            {portfolioData.hobbies.map((hobby, index) => (
              <li key={index}>
                <EditableField isEditing={isEditing} value={hobby} onChange={handleListItemChange('hobbies', index)} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

export default App;
