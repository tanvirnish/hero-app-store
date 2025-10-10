import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";

const RatingsChart = ({ ratings }) => (
    <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={ratings}
                layout="vertical"
                margin={{ top: 20, right: 20, bottom: 20, left: 10 }}
            >
                <CartesianGrid stroke="#f5f5f5" vertical={false} horizontal={false} />
                <XAxis type="number" tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" reversed tickLine={false} axisLine={false} />
                <Bar dataKey="count" fill="#FF8811" barSize={30} isAnimationActive={false} cursor="default" />
            </BarChart>
        </ResponsiveContainer>
    </div>
);

export default RatingsChart;
