type habits = {
    name: string;
    completed: boolean;
};

function Habits() {
    const habits: habits[] = [
        { name: 'Drink Water', completed: true },
        { name: 'Exercise', completed: false },
        { name: 'Read a Book', completed: true },
    ];

    return (
        <div>
            <h2>Habits</h2>
            <ul>
                {habits.map((habit, index) => (
                    <li key={index}>
                        {habit.name} - {habit.completed ? 'Completed' : 'Not Completed'}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Habits;