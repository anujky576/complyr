// To support: system="express" scale="medium" color="light"
// import these spectrum web components modules:
import "@spectrum-web-components/theme/express/scale-medium.js";
import "@spectrum-web-components/theme/express/theme-light.js";

// To learn more about using "swc-react" visit:
// https://opensource.adobe.com/spectrum-web-components/using-swc-react/
import { Button } from "@swc-react/button";
import { Theme } from "@swc-react/theme";
import React, { useState } from "react";
import "./App.css";

const App = ({ addOnUISdk, sandboxProxy }) => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [filePreview, setFilePreview] = useState(null);
    const [isDragging, setIsDragging] = useState(false);

    function generatePreview(file) {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFilePreview(reader.result);
            };
            reader.readAsDataURL(file);
        } else if (file.type === 'application/pdf') {
            setFilePreview('pdf');
        } else {
            setFilePreview(null);
        }
    }

    function handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            generatePreview(file);
            console.log('File selected:', file.name);
        }
    }

    function handleDragOver(event) {
        event.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave(event) {
        event.preventDefault();
        setIsDragging(false);
    }

    function handleDrop(event) {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files[0];
        if (file) {
            setSelectedFile(file);
            generatePreview(file);
            console.log('File dropped:', file.name);
        }
    }

    function handleRemoveFile() {
        setSelectedFile(null);
        setFilePreview(null);
        document.getElementById('fileInput').value = '';
    }

    function handleBrowseClick() {
        document.getElementById('fileInput').click();
    }

    function handleAnalyzeCurrentDesign() {
        console.log('Analyzing current design...');
        // Add your analysis logic here
    }

    return (
        // Please note that the below "<Theme>" component does not react to theme changes in Express.
        // You may use "addOnUISdk.app.ui.theme" to get the current theme and react accordingly.
        <Theme system="express" scale="medium" color="light">
            <div className="container">
                {/* Header */}
                <div className="header">
                    <div className="logo-container">
                        <div className="logo-circle">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <circle cx="12" cy="12" r="10" stroke="#8B2F4A" strokeWidth="3" fill="none"/>
                            </svg>
                        </div>
                        <h1 className="title">BrandGuard AI</h1>
                    </div>
                </div>

                {/* Design Analyzer Section */}
                <div className="section">
                    <h2 className="section-title">Design Analyzer</h2>
                    <p className="section-subtitle">Upload or analyze your current design</p>

                    {/* Drag & Drop Area */}
                    <div 
                        className={`drop-zone ${isDragging ? 'dragging' : ''}`}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        {!selectedFile ? (
                            <>
                                <svg className="upload-icon" width="48" height="48" viewBox="0 0 48 48" fill="none">
                                    <path d="M24 32V16M24 16L18 22M24 16L30 22" stroke="#8B2F4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    <path d="M38 28V36C38 37.1046 37.1046 38 36 38H12C10.8954 38 10 37.1046 10 36V28" stroke="#8B2F4A" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                                <p className="drop-text">Drag & drop files here</p>
                                <p className="or-text">or</p>
                                <Button 
                                    size="m" 
                                    variant="accent"
                                    onClick={handleBrowseClick}
                                    className="browse-button"
                                >
                                    Browse Files
                                </Button>
                                <p className="file-types">PNG, JPG, SVG, PDF</p>
                            </>
                        ) : (
                            <div className="file-preview-inline">
                                <button className="remove-file-inline" onClick={handleRemoveFile} title="Remove file">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <circle cx="10" cy="10" r="10" fill="white"/>
                                        <path d="M13 7L7 13M7 7L13 13" stroke="#8B2F4A" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                </button>
                                {filePreview && filePreview !== 'pdf' ? (
                                    <img src={filePreview} alt="Preview" className="preview-image" />
                                ) : filePreview === 'pdf' ? (
                                    <div className="pdf-icon">
                                        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                                            <path d="M40 8H16C14.9 8 14 8.9 14 10V54C14 55.1 14.9 56 16 56H48C49.1 56 50 55.1 50 54V18L40 8Z" fill="#E0E0E0"/>
                                            <path d="M40 8V18H50" fill="#BDBDBD"/>
                                            <text x="32" y="38" fontSize="12" fill="#757575" textAnchor="middle" fontWeight="bold">PDF</text>
                                        </svg>
                                    </div>
                                ) : null}
                                <p className="file-name-inline">{selectedFile.name}</p>
                            </div>
                        )}
                        <input 
                            id="fileInput"
                            type="file" 
                            accept=".png,.jpg,.jpeg,.svg,.pdf"
                            onChange={handleFileSelect}
                            style={{ display: 'none' }}
                        />
                    </div>

                    {/* OR Divider */}
                    <div className="divider">
                        <span className="divider-text">OR</span>
                    </div>

                    {/* Analyze Current Design Button */}
                    <Button 
                        size="l" 
                        variant="accent"
                        onClick={handleAnalyzeCurrentDesign}
                        className="analyze-button"
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ marginRight: '8px' }}>
                            <circle cx="10" cy="10" r="6" stroke="currentColor" strokeWidth="1.5"/>
                            <path d="M10 7V10L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                            <path d="M5 2L6 4M15 2L14 4M2 5L4 6M2 15L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        Analyze Current Design
                    </Button>
                </div>
            </div>
        </Theme>
    );
};

export default App;
