let clubs = [
  { id: '1', name: 'IT Club', president: 'Huy', active: true },
  { id: '2', name: 'Music Club', president: 'Nam', active: true }
];

export default {
  'GET /api/clubs': () => clubs,

  'POST /api/clubs': (req: any, res: any) => {
    const newClub = { id: Date.now().toString(), ...req.body };
    clubs.push(newClub);
    res.send(newClub);
  },

  'DELETE /api/clubs/:id': (req: any, res: any) => {
    clubs = clubs.filter(c => c.id !== req.params.id);
    res.send(true);
  }
};