"use client";

import { useEffect, useState } from "react";

export default function MyLinks() {
    const [links, setLinks] = useState([]);

    const [editing, setEditing] = useState(false);
    const [editData, setEditData] = useState({
        _id: "",
        url: "",
        shorturl: "",
    });

    const copyLink = (link) => {
        navigator.clipboard.writeText(link);
        alert("Copied!");
    };
    const deleteLink = async (id) => {
        const res = await fetch("/api/delete", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ id }),
        });

        const data = await res.json();

        if (data.success) {
            setLinks(links.filter((link) => link._id !== id));
            alert("Deleted!");
        }
    };

    const editLink = (link) => {
        setEditing(true);
        setEditData(link);
    };

    const saveEdit = async () => {
        const res = await fetch("/api/edit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(editData),
        });

        const data = await res.json();

        if (data.success) {
            alert("Link Updated!");
            window.location.reload();
        } else {
            alert(data.message);
        }
    };


    useEffect(() => {
        // const user = JSON.parse(localStorage.getItem("user"));
        const userData = localStorage.getItem("user");
        const user = userData ? JSON.parse(userData) : null;

        if (!user) {
            window.location.href = "/login";
            return;
        }

        fetch("/api/mylinks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                email: user.email,
            }),
        })
            .then((res) => res.json())
            .then((data) => {
                setLinks(data.links);
            });
    }, []);

    return (
        <div>

            {editing && (
                <div className="bg-white p-4 rounded-lg shadow mb-4">
                    <h2 className="text-xl font-bold mb-3">Edit Link</h2>

                    <input
                        type="text"
                        value={editData.url}
                        onChange={(e) =>
                            setEditData({ ...editData, url: e.target.value })
                        }
                        className="w-full border p-2 rounded mb-2"
                        placeholder="Original URL"
                    />

                    <input
                        type="text"
                        value={editData.shorturl}
                        onChange={(e) =>
                            setEditData({ ...editData, shorturl: e.target.value })
                        }
                        className="w-full border p-2 rounded mb-2"
                        placeholder="Short URL"
                    />

                    <button
                        onClick={saveEdit}
                        className="bg-green-600 text-white px-4 py-2 rounded"
                    >
                        Save
                    </button>
                </div>

            )}

            <div className="max-w-3xl mx-auto p-6">
                <h1 className="text-2xl font-bold mb-4">My Links</h1>

                {links.length === 0 ? (
                    <p>No links found.</p>
                ) : (
                    links.map((link) => (
                        <div
                            key={link._id}
                            className="border rounded-lg p-4 mb-3 bg-purple-100"
                        >
                            <p><b>Original URL:</b> {link.url}</p>

                            <p><b>Short URL:</b> {link.shorturl}</p>
                            <button
                                onClick={() =>
                                    copyLink(`${process.env.NEXT_PUBLIC_HOST}/${link.shorturl}`)
                                }
                                className="bg-purple-600 text-white px-3 py-1 rounded mt-2"
                            >
                                Copy
                            </button>

                            <button
                                onClick={() => editLink(link)}
                                className="bg-yellow-500 text-white px-3 py-1 rounded mt-2 ml-2"
                            >
                                Edit
                            </button>


                            <button
                                onClick={() => deleteLink(link._id)}
                                className="bg-red-500 text-white px-3 py-1 rounded mt-2 ml-2"
                            >
                                Delete
                            </button>



                            <p><b>Clicks:</b> {link.clicks}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}