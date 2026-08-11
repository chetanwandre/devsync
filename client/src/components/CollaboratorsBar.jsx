const COLLABORATORS = [
  { name: 'Alex Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', online: true },
  { name: 'Sam Rivera', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam', online: true },
  { name: 'Jordan Lee', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan', online: false },
];

function CollaboratorsBar() {
  return (
    <div className="collaborators" title="Active reviewers">
      {COLLABORATORS.map((c) => (
        <img
          key={c.name}
          src={c.avatar}
          alt={c.name}
          className={`collaborator-avatar ${c.online ? 'online' : ''}`}
          title={`${c.name}${c.online ? ' (online)' : ''}`}
        />
      ))}
    </div>
  );
}

export default CollaboratorsBar;
