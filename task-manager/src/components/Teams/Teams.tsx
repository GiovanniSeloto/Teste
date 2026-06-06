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
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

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
        </div>
    )
}
