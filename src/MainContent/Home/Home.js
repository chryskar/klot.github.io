import './Home.css'
import KyriakosImage from './PXL_20250606_182056824.jpg'
import React, { useState, useEffect } from "react";
import BibtexParser from "bibtex-parse-js";

function Home () {
    return (
        <div>
            <div className="d-flex justify-content-center mx-5">
                <div className="d-flex flex-column flex-xl-row justify-content-center align-items-center"
                     style={{maxWidth: '1536px'}}>
                    {/* Image */}
                    <img src={KyriakosImage} alt="Kyriakos img" className="main-image m-3"></img>
                    {/* Details */}
                    <div className="d-flex flex-column justify-content-center m-3">
                        <h1 className="fw-bold">Kyriakos Lotidis</h1>
                        <span> I am a final year Ph.D. Candidate in Operations Research at Stanford University.
                            My expected graduation date is in December of 2025 and I am excited to explore job opportunities in industry or research centers.</span>
                        <br/>
                        <span> My advisors are Nicholas Bambos & Jose Blanchet. My research focuses on online learning, game theory, and optimization. 
                            In summer 2025, I was a quantitative research intern at <a href="https://www.qube-rt.com" target="_blank" rel="noopener noreferrer" style={{marginRight: '0px'}}> Qube Research & Technologies</a>, in London, UK. 
                            In summer 2024, I was a Ph.D. Machine Learning Engineer intern at <a href="https://www.uber.com/us/en/about/" target="_blank" rel="noopener noreferrer" style={{marginRight: '0px'}}> Uber Technologies Inc.</a>, in San Francisco, USA.
                            Before coming to Stanford, I completed my undergrad studies at NTUA majoring in computer science and electrical engineering, where I worked with Dimitris Fotakis.
                        </span>
                        <div className="row">
                            <div className="col-md mt-5">
                                <h3 className="fw-bold">Interests</h3>
                                <ul className="ul-interests mb-0">
                                    <li>Online Learning</li>
                                    <li>Game Theory</li>
                                    <li>Optimization</li>
                                </ul>
                            </div>
                            <div className="col-md mt-5">
                                <h3 className="fw-bold">Education</h3>
                                <ul className="ul-edu fa-ul mb-2">
                                    <li>
                                        <i className="fa-li fas fa-graduation-cap"></i>
                                        <div className="description">
                                            <p className="course" style={{fontWeight: 500, marginBottom: '0px'}}>
                                                Ph.D., Operations Research, 2020 - Present
                                            </p>
                                            <p className="institution" style={{fontWeight: 300, marginBottom: '2px'}}>
                                                Stanford University
                                            </p>
                                        </div>
                                    </li>
                                    <li>
                                        <i className="fa-li fas fa-graduation-cap"></i>
                                        <div className="description">
                                            <p className="course" style={{fontWeight: 500, marginBottom: '0px'}}>
                                                M.Sc., Statistics, 2024
                                            </p>
                                            <p className="institution" style={{fontWeight: 300, marginBottom: '2px'}}>
                                                Stanford University
                                            </p></div>
                                    </li>
                                    <li>
                                        <i className="fa-li fas fa-graduation-cap"></i>
                                        <div className="description">
                                            <p className="course" style={{fontWeight: 500, marginBottom: '0px'}}>
                                                B.Sc. & M.Sc., Electrical and Computer Engineering, 2018
                                            </p>
                                            <p className="institution" style={{fontWeight: 300, marginBottom: '2px'}}>
                                                National Technical University of Athens
                                            </p>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Publications />
        </div>
    )
}

export default Home;

function Publications() {
    const [citations, setCitations] = useState([]);

    useEffect(() => {
        fetch("bibtex.bib")
            .then((response) => response.text())
            .then((bibTeXString) => {
                console.log("Raw BibTeX Data:", bibTeXString);

                const parsedData = BibtexParser.toJSON(bibTeXString);
                console.log("Parsed Data:", parsedData);

                // Sort citations by year (latest to oldest, if needed)
                // parsedData.sort((a, b) => b.fields.year - a.fields.year);
                console.log("Sorted Data:", parsedData);

                setCitations(parsedData);
            })
            .catch((error) => {
                console.error("Error fetching or parsing BibTeX data:", error);
                // Handle errors appropriately, e.g., display an error message
            });
    }, []);

    return (
        <div>
            <div className="d-flex flex-column align-items-center mx-5">
                <h1 className="fw-bold">Publications</h1>
                <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                <div className="container d-flex flex-wrap justify-content-center">
                    {/* Display Journal Publications */}
                    <div>
                        <h2 className="text-center"></h2>
                        <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                        {citations
                            .map((citation, index) => (
                                <div key={citation.citationKey}>
                                    <p> <span dangerouslySetInnerHTML={{ __html: citation.entryTags.author.replace(/Lotidis, Kyriakos/g, '<strong>Lotidis Kyriakos</strong>') }} />, "<a href={citation.entryTags.url} target="_blank" rel="noopener noreferrer" style={{marginRight: '0px'}}><strong>{citation.entryTags.title}</strong></a>", in {citation.entryTags.booktitle}, {citation.entryTags.year}{citation.entryTags.note}. <a href={citation.entryTags.url} target="_blank" rel="noopener noreferrer" style={{marginRight: '0px' }}> {citation.entryTags.doi}</a></p>
                                    {/*<p>Title: {citation.entryTags.title}</p>*/}
                                    {/*<p>Year: {citation.entryTags.year}</p>*/}
                                    {/* Add more fields as needed */}
                                </div>
                            ))}
                    </div>
                    <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                </div>
            </div>
        </div>
    );
}