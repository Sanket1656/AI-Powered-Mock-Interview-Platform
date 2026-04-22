import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './Navbar';
const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const Student = () => {
    const navigate = useNavigate();
    const [interviewData, setInterviewData] = useState(null);
    const [evaluation, setEvaluation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const data = localStorage.getItem('interviewData');
        if (data) {
            setInterviewData(JSON.parse(data));
        } else {
            navigate('/dashboard');
        }
    }, [navigate]);

    if (!interviewData) return (
        <div className="flex h-screen items-center justify-center bg-gray-50 text-gray-900">
            Loading...
        </div>
    );

    const handleEvaluate = async () => {
        try {
            setLoading(true);
            setError("");
            
            const qaText = interviewData.answers.map((itm, i) => `Q${i+1}: ${itm.question}\nA${i+1}: ${itm.answer || "No answer provided"}`).join("\n\n");
            const promptText = `Evaluate the following interview answers given by a candidate. Provide constructive feedback, point out mistakes, and give an overall rating out of 10.\n\n${qaText}`;

            const response = await axios.post('https://api.groq.com/openai/v1/chat/completions', {
                model: "llama-3.3-70b-versatile",
                messages: [
                    { role: "system", content: "You are an expert technical interviewer giving feedback. Format your response cleanly using markdown or text." },
                    { role: "user", content: promptText }
                ],
                temperature: 0.7,
                max_tokens: 1500,
                top_p: 1,
                stream: false
            }, {
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${API_KEY}`
                }
            });

            const text = response.data.choices[0].message.content;
            setEvaluation(text);
        } catch (err) {
            console.error(err);
            setError("Failed to get evaluation. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden text-gray-900">
            <Navbar />
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
                    <div className="flex items-center md:hidden">
                        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
                            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">AI</div>
                        </div>
                    </div>
                    <h1 className="text-lg font-semibold border-none pb-0 hidden md:block text-gray-800">
                        Interview Evaluation
                    </h1>
                    <div className="flex items-center gap-4">
                        <div className="h-8 w-8 rounded-full bg-gray-200 border-2 border-white shadow-sm overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff" alt="User" className="h-full w-full object-cover" />
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto space-y-8">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Interview Completed</h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Review the questions generated and your provided answers below.
                    </p>
                </div>

                <div className="space-y-6">
                    {interviewData.answers && interviewData.answers.map((item, index) => (
                        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all hover:shadow-md">
                            <div className="px-6 py-4 border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-lg font-medium text-gray-900 flex items-start gap-2">
                                    <span className="font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Q{index + 1}</span> 
                                    <span>{item.question}</span>
                                </h3>
                            </div>
                            <div className="p-6">
                                <div className="text-base text-gray-700 whitespace-pre-wrap flex flex-col gap-2">
                                    <span className="font-semibold text-gray-900 text-sm uppercase tracking-wider">Your Answer</span>
                                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 min-h-15">
                                        {item.answer ? item.answer : <span className="text-gray-400 italic">No answer provided</span>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-200 mt-8">
                    <div className="flex flex-col gap-2">
                        <button 
                            onClick={handleEvaluate}
                            disabled={loading || evaluation}
                            className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {loading ? "Evaluating Responses..." : "Evaluate Answers"}
                        </button>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                    </div>

                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="inline-flex items-center gap-2 rounded-md bg-white border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-all cursor-pointer"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Dashboard
                    </button>
                </div>

                {evaluation && (
                    <div className="bg-white rounded-xl shadow-sm border border-indigo-200 overflow-hidden mb-8 mt-6 ring-1 ring-inset ring-indigo-50">
                        <div className="px-6 py-4 border-b border-indigo-100 bg-indigo-50 flex items-center gap-3">
                            <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                                AI
                            </div>
                            <h3 className="text-lg font-bold text-indigo-900">AI Evaluation Report</h3>
                        </div>
                        <div className="p-6">
                            <div className="prose prose-indigo max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed">
                                {evaluation}
                            </div>
                        </div>
                    </div>
                )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Student;