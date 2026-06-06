import { useEffect, useState } from 'react';
import { teamApi } from '../../api/Team';
import type { TeamData } from '../../api/Team';
import './Teams.css';

interface TeamsProps {
    selectedTeamId?: number;
    onTeamChange: (teamId: number | undefined) => void;
}

export function Teams({ selectedTeamId, onTeamChange }: TeamsProps){
    const [teams, setTeams] = useState<TeamData[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        let isActive = true;

        async function loadTeams() {
            try {
                const response = await teamApi.getAll();

                if (!isActive) {
                    return;
                }

                setTeams(response.data);
                setError('');
            } catch {
                if (isActive) {
                    setError('Falha ao carregar equipes do servidor.');
                }
            } finally {
                if (isActive) {
                    setLoading(false);
                }
            }
        }

        loadTeams();

        return () => {
            isActive = false;
        };
    }, []);

    const handleTeamChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value;
        onTeamChange(value ? Number(value) : undefined);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = event.target;
        setFormData((currentData) => ({
            ...currentData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError('');
        setSuccess('');

        if (!formData.name.trim()) {
            setError('O nome da equipe e obrigatorio.');
            return;
        }

        setSaving(true);

        try {
            const response = await teamApi.create({
                name: formData.name,
                description: formData.description,
            });

            setTeams((currentTeams) => [...currentTeams, response.data]);
            setFormData({
                name: '',
                description: '',
            });
            onTeamChange(response.data.id_team);
            setSuccess('Equipe criada com sucesso.');
        } catch {
            setError('Falha ao criar equipe no servidor.');
        } finally {
            setSaving(false);
        }
    };

    return(
        <div className="Teams">
            <h1>Equipes</h1>
            <select
                className="SelectionTeams"
                value={selectedTeamId ?? ''}
                onChange={handleTeamChange}
                disabled={loading || teams.length === 0}
            >
                <option value="">
                    {loading ? 'Carregando equipes...' : 'Selecione uma equipe'}
                </option>
                {teams.map((team) => (
                    <option key={team.id_team} value={team.id_team}>
                        {team.name}
                    </option>
                ))}
            </select>
            {error && <p className="TeamError">{error}</p>}
            {success && <p className="TeamSuccess">{success}</p>}

            <form className="TeamForm" onSubmit={handleSubmit}>
                <input
                    className="TeamInput"
                    type="text"
                    name="name"
                    placeholder="Nome da equipe"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={saving}
                    required
                />
                <textarea
                    className="TeamInput"
                    name="description"
                    placeholder="Descricao da equipe"
                    value={formData.description}
                    onChange={handleChange}
                    disabled={saving}
                />
                <button className="TeamCreateButton" type="submit" disabled={saving}>
                    {saving ? 'Criando...' : 'Criar equipe'}
                </button>
            </form>
        </div>
    )
}
