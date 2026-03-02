import { useMemo } from 'react';
import type { ClanWarData } from '../types/ClanWarData';
import './WarStatsTable.css';

interface MemberStats {
  tag: string;
  name: string;
  townhallLevel: number;
  mapPosition: number;
  attack1Stars: number | null;
  attack2Stars: number | null;
  attack1Destruction: number | null;
  attack2Destruction: number | null;
  attack1DefenderPosition: number | null;
  attack2DefenderPosition: number | null;
  totalStars: number;
  attacksUsed: number;
  attacksMissing: number;
  best3StarPosition: number | null; // Position of opponent base for best 3-star attack
}

export function WarStatsTable({ warData }: { warData: ClanWarData }) {
  const memberStats = useMemo(() => {
    if (!warData.clan.members) return [];

    const opponentMembers = warData.opponent.members || [];
    const attacksPerMember = warData.attacksPerMember || 2;

    const stats: MemberStats[] = warData.clan.members.map((member) => {
      const attacks = member.attacks || [];
      const attacksUsed = attacks.length;
      const attacksMissing = attacksPerMember - attacksUsed;

      // Get attack details
      const attack1 = attacks[0];
      const attack2 = attacks[1];

      // Find defender positions
      const getDefenderPosition = (defenderTag: string) => {
        const defender = opponentMembers.find(m => m.tag === defenderTag);
        return defender?.mapPosition || null;
      };

      const attack1DefenderPosition = attack1 ? getDefenderPosition(attack1.defenderTag) : null;
      const attack2DefenderPosition = attack2 ? getDefenderPosition(attack2.defenderTag) : null;

      // Find best 3-star attack position
      let best3StarPosition: number | null = null;
      attacks.forEach(attack => {
        if (attack.stars === 3) {
          const defenderPos = getDefenderPosition(attack.defenderTag);
          if (defenderPos !== null && (best3StarPosition === null || defenderPos < best3StarPosition)) {
            best3StarPosition = defenderPos;
          }
        }
      });

      const totalStars = attacks.reduce((sum, attack) => sum + attack.stars, 0);

      return {
        tag: member.tag,
        name: member.name,
        townhallLevel: member.townhallLevel,
        mapPosition: member.mapPosition,
        attack1Stars: attack1?.stars ?? null,
        attack2Stars: attack2?.stars ?? null,
        attack1Destruction: attack1?.destructionPercentage ?? null,
        attack2Destruction: attack2?.destructionPercentage ?? null,
        attack1DefenderPosition,
        attack2DefenderPosition,
        totalStars,
        attacksUsed,
        attacksMissing,
        best3StarPosition,
      };
    });

    // Sort by: 
    // 1. Has 3-star (yes first)
    // 2. Best 3-star position (lower/harder base position first)
    // 3. Total stars (more stars first)
    // 4. Map position
    return stats.sort((a, b) => {
      // Has 3-star comparison
      const aHas3Star = a.best3StarPosition !== null ? 1 : 0;
      const bHas3Star = b.best3StarPosition !== null ? 1 : 0;
      if (aHas3Star !== bHas3Star) return bHas3Star - aHas3Star;

      // If both have 3-star, compare positions (lower is better)
      if (a.best3StarPosition !== null && b.best3StarPosition !== null) {
        if (a.best3StarPosition !== b.best3StarPosition) {
          return a.best3StarPosition - b.best3StarPosition;
        }
      }

      // Compare total stars
      if (a.totalStars !== b.totalStars) return b.totalStars - a.totalStars;

      // Finally by map position
      return a.mapPosition - b.mapPosition;
    });
  }, [warData]);

  const exportToTextFile = () => {
    const rankings = memberStats.map((member, index) => {
      const rank = `#${index + 1}`;
      const best3Star = member.best3StarPosition !== null 
        ? member.best3StarPosition.toString()
        : 'none';
      return `${rank} ${member.name} - ${best3Star}`;
    });

    const textContent = rankings.join(', ');

    // Create blob and download
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `war-performance-${warData.clan.name.replace(/\s+/g, '-')}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="war-stats-container">
      <div className="header-section">
        <div>
          <h2>War Performance Leaderboard</h2>
          <p className="war-state">War State: <strong>{warData.state}</strong></p>
        </div>
        <button className="export-button" onClick={exportToTextFile}>
          📄 Export to Text File
        </button>
      </div>
      
      <div className="table-wrapper">
        <table className="war-stats-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Player</th>
              <th>TH</th>
              <th>Pos</th>
              <th>Attack 1</th>
              <th>Attack 2</th>
              <th>Total ⭐</th>
              <th>Missed</th>
              <th>Best 3⭐ Base</th>
            </tr>
          </thead>
          <tbody>
            {memberStats.map((member, index) => (
              <tr key={member.tag} className={member.attacksMissing > 0 ? 'missing-attacks' : ''}>
                <td className="rank-cell">{index + 1}</td>
                <td className="name-cell">{member.name}</td>
                <td className="th-cell">{member.townhallLevel}</td>
                <td className="pos-cell">{member.mapPosition}</td>
                <td className="attack-cell">
                  {member.attack1Stars !== null ? (
                    <>
                      <span className="stars">{'⭐'.repeat(member.attack1Stars)}</span>
                      <span className="destruction">{member.attack1Destruction}%</span>
                      <span className="defender-pos">vs #{member.attack1DefenderPosition}</span>
                    </>
                  ) : (
                    <span className="no-attack">-</span>
                  )}
                </td>
                <td className="attack-cell">
                  {member.attack2Stars !== null ? (
                    <>
                      <span className="stars">{'⭐'.repeat(member.attack2Stars)}</span>
                      <span className="destruction">{member.attack2Destruction}%</span>
                      <span className="defender-pos">vs #{member.attack2DefenderPosition}</span>
                    </>
                  ) : (
                    <span className="no-attack">-</span>
                  )}
                </td>
                <td className="total-stars-cell">{member.totalStars}</td>
                <td className="missed-cell">
                  {member.attacksMissing > 0 ? (
                    <span className="missed-indicator">{member.attacksMissing}</span>
                  ) : (
                    '✓'
                  )}
                </td>
                <td className="best-three-star-cell">
                  {member.best3StarPosition !== null ? (
                    <span className="three-star-badge">#{member.best3StarPosition}</span>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
