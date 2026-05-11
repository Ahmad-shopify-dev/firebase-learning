import React, { useEffect, useRef, useState } from 'react';
import { db, postscollection } from '../firebase/firestore';
import { addDoc, deleteDoc, doc, getDoc, getDocs, onSnapshot, updateDoc } from '@firebase/firestore';

const Posts = () => {

    const [error, setError] = useState(null);
    const [posts, setPosts] = useState(null); 
    const [newPost, setNewPost] = useState({title: "", body: "", category: ""});
    const createFormRef = useRef();

    async function fetchPosts() {
        try {
            const snapshot = await getDocs(postscollection);
            const data = snapshot.docs.map(doc => ({
                ...doc.data(), 
                id: doc.id
            }));
            console.log(data);
            // setPosts(data);
        } catch(error) {
            console.log("Error while fetching: ", error, error.message);
            setError(error.message); 
        }
    }

    useEffect(() => {
        fetchPosts();
    }, []);

    // SNAPSHOT EFFECT TO REAL TIME UPDATE THE DATA
    useEffect(() => {
        const subscribeToSnapshot = onSnapshot(postscollection, (snapshot) => {
            const data = snapshot.docs.map(post => ({
                ...post.data(),
                id: post.id
            }));
            console.log("____ SUBSCRIBED ____");
            setPosts(data);
        })

        // UNSUBSCRIBE FROM THE SNAPSHOT
        return () => subscribeToSnapshot(); 
    }, [])

    useEffect(() => {
        const trigger = setTimeout(() => {
            setError("");
        }, 3000);

        return () => {
            clearTimeout(trigger);
        }
    }, [error]);

    const submitHandler = async (e) => {
        e.preventDefault();

        try {
            const doc = await addDoc(postscollection, newPost);
            if(doc) {
                e.target.reset();
                setNewPost({title: "", body: "", category: ""})
                // fetchPosts();
            }
        } catch(error) {
            console.log("Error while creating: ", error, error.message);
            setError(error.message); 
        }
    }

    const editHandler = async (id) => {
        // TO NOT CREATE ANOTHER SEPARATE LOGIC FOR EDIT DUE TO DUMBNESS
        // I JUST SET THIS LIKE IF SOMEONE WRITE CONTENT IN FORM AND CLICK THE EDIT BUTTON IT WILL UPDATE THE POST
        try {
            const refToDoc = await doc(db, "posts", id);
            if(refToDoc) {
                await updateDoc(refToDoc, newPost);
                createFormRef.current.reset();
                setNewPost({title: "", body: "", category: ""})
            }
        } catch(error) {
            console.log("Error while Editing: ", error, error.message);
            setError(error.message); 
        }
    }

    const deleteHandler = async (id) => {
        try {
            const refToDoc = await doc(db, "posts", id);
            if(refToDoc) {
                await deleteDoc(refToDoc);
                // fetchPosts();
            }
        } catch(error) {
            console.log("Error while deleting: ", error, error.message);
            setError(error.message); 
        }
    }

    return (

        <div className="container animate-fade-in" style={{ paddingBlock: 'var(--space-12)' }}>
        <header style={{ marginBottom: 'var(--space-12)', textAlign: 'center' }}>
            <h1 className="hero-title">Manage Posts</h1>
            <p className="hero-subtitle">Create, Read, Update, and Delete your content with a clean and modern interface.</p>
        </header>

        {error && <p>{error}</p>}

        <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: 'var(--space-8)', 
            alignItems: 'start' 
        }}>
            
            <section className="card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 'var(--space-6)', color: 'var(--primary)' }}>Post Editor</h2>
            <form onSubmit={submitHandler} ref={createFormRef}>
                <div className="form-group">
                <label className="label">Post Title</label>
                <input 
                    type="text" 
                    className="input" 
                    placeholder="Enter a catchy title..." 
                    onChange={(e) => setNewPost((old) => ({...old, title: e.target.value}))}
                />
                </div>
                
                <div className="form-group">
                <label className="label">Content Body</label>
                <textarea 
                    className="input" 
                    rows="6" 
                    placeholder="What's on your mind?"
                    style={{ resize: 'vertical' }}
                    onChange={(e) => setNewPost((old) => ({...old, body: e.target.value}))}
                ></textarea>
                </div>

                <div className="form-group">
                <label className="label">Category</label>
                <select className="input" onChange={(e) => setNewPost((old) => ({...old, category: e.target.value || 'development'}))}>
                    <option>Technology</option>
                    <option>Design</option>
                    <option>Development</option>
                </select>
                </div>

                <button className="btn btn-primary" style={{ width: '100%', marginTop: 'var(--space-2)' }}>
                    Submit Post
                </button>
            </form>
            </section>

            <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: 'var(--space-6)' 
            }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Recent Activity</h2>
                <span style={{ 
                background: 'var(--bg-lighter)', 
                padding: '0.25rem 0.75rem', 
                borderRadius: 'var(--radius-full)', 
                fontSize: '0.75rem',
                color: 'var(--text-main)'
                }}>
                {posts ? posts.length: 0} Posts Found
                </span>
            </div>

            {/* READ ITEMS */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {posts && posts.map((item) => (
                <div key={item.id} className="card" style={{ 
                    padding: 'var(--space-4) var(--space-6)', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    background: 'var(--glass-bg)',
                    backdropFilter: 'var(--glass-blur)'}}>
                    <div style={{ overflow: 'hidden' }}>
                    <h3 style={{ 
                        fontSize: '1.1rem', 
                        marginBottom: '0.25rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                    }}>
                        {item.title}
                    </h3>
                    <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--primary)' }}>{item.category}</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>&bull;</span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>2 hours ago</span>
                    </div>
                    </div>
                    
                    <div style={{ display: 'flex', gap: 'var(--space-2)', marginLeft: 'var(--space-4)' }}>
                    <button className="btn" style={{ 
                        padding: '0.5rem', 
                        background: 'var(--bg-lighter)', 
                        borderRadius: 'var(--radius-sm)',
                        minWidth: '40px'
                    }} title="Edit Post"
                    onClick={() => editHandler(item.id)}
                    >
                        ✏️
                    </button>
                    <button className="btn" style={{ 
                        padding: '0.5rem', 
                        background: 'rgba(239, 68, 68, 0.1)', 
                        color: 'var(--error)', 
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        borderRadius: 'var(--radius-sm)',
                        minWidth: '40px'
                    }} title="Delete Post"
                    onClick={() => deleteHandler(item.id)}
                    > 
                        🗑️
                    </button>
                    </div>
                </div>
                ))}
            </div>
            
            <button className="btn" style={{ 
                width: '100%', 
                marginTop: 'var(--space-6)', 
                border: '1px dashed var(--text-dim)',
                color: 'var(--text-dim)',
                background: 'transparent'
            }}>
                Load More Posts
            </button>
            </section>

        </div>
        </div>
    );
};

export default Posts;
