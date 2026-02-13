const Dashboard = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Card Statistic {i}</h3>
                        <p className="text-gray-500">Some meaningful content goes here for the user to see.</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
