INSERT INTO Tasks (Title, Description, Status, Priority)
VALUES
('Fix login bug', 'Investigate login', 'completed', 'high'),
('Build dashboard', 'Create UI', 'pending', 'medium'),
('Update API', 'Improve endpoint', 'completed', 'high'),
('Write tests', 'Cover validation', 'pending', 'low'),
('Review documentation', 'Update README', 'pending', 'medium');

select * from tasks where status = 'pending';

select * from status, count(*) as TaskCount from tasks group by status order by status;

select * from tasks order by CreatedAt desc, TaskId desc limit 3;

