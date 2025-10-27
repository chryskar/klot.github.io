import './Home.css'
import KyriakosImage from './IMG_2716.jpg'
import React, { useState, useEffect } from "react";
import BibtexParser from "bibtex-parse-js";
import PdfCV from './klotidis_cv.pdf';  // Provide the correct path to your CV PDF file
import 'academicons/css/academicons.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Home() {
    return (
        <div>
            <div className="d-flex justify-content-center mx-5">
                <div className="d-flex flex-column flex-xl-row justify-content-center align-items-start"
                    style={{ maxWidth: '1536px' }}>
                    <div className="profile-container" style={{ textAlign: 'center' }}>
                        <img
                            src={KyriakosImage}
                            alt="Kyriakos img"
                            className="main-image m-3"
                            style={{ display: 'block', margin: '0 auto' }}
                        />
                        {/* Links under the image */}
                        <div className="social-links" style={{ marginTop: '10px' }}>
                            <a
                                href="mailto:klotidis@stanford.edu"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'black', marginInline: '8px' }}
                            >
                                <i className="fas fa-envelope huge-icon" style={{ fontSize: '45px' }}></i>
                            </a>

                            {/* <a
                                href="https://www.linkedin.com/in/chrys-karakasis"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'black', marginInline: '8px' }}
                            >
                                <i className="fab fa-linkedin huge-icon" style={{ fontSize: '45px' }}></i>
                            </a> */}

                            <a
                                href="https://scholar.google.com/citations?user=Ls0cipcAAAAJ&hl=en&oi=ao"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{ color: 'black', marginInline: '8px' }}
                            >
                                <i className="fab fa-google-scholar huge-icon" style={{ fontSize: '45px' }}></i>
                            </a>

                            <a href={PdfCV} aria-label="cv" style={{ color: 'black', marginInline: '8px' }}>
                                <i className="ai ai-cv-square huge-icon" style={{ fontSize: '45px' }}></i>
                            </a>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="d-flex flex-column justify-content-center m-3">
                        <h1 className="fw-bold">Kyriakos Lotidis</h1>
                        <span> I am a final year Ph.D. candidate in Operations Research at Stanford University, where I am fortunate to be advised by Nicholas Bambos and Jose Blanchet.
                            My research lies in the intersection of game theory, online learning and optimization, where I study the convergence and stability properties of learning dynamics in multi-agent environments.
                            I also hold a M.Sc. in Statistics from Stanford University. Prior to that, I obtained my undergraduate degree in Electrical and Computer Engineering from National Technical University of Athens in Greece, where I was advised by Dimitris Fotakis.
                            During my Ph.D., I interned at <a href="https://www.uber.com/us/en/about/" target="_blank" rel="noopener noreferrer" style={{ marginRight: '0px' }}> Uber Technologies Inc.</a>, and <a href="https://www.qube-rt.com" target="_blank" rel="noopener noreferrer" style={{ marginRight: '0px' }}> Qube Research & Technologies</a>.
                        </span>

                        <Publications />

                    </div>
                </div>
            </div>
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
                <div style={{ marginTop: "1em" }} /> {/* Empty line */}

                <h1 className="fw-bold">Publications</h1>
                <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                <div className="container d-flex flex-wrap justify-content-center">
                    {/* Display Journal Publications */}
                    <div>
                        <h2 className="text-center"></h2>
                        <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                        {citations
                            .map((citation, index) => (
                                <div key={citation.citationKey} style={{ marginBottom: '1em', lineHeight: '1.2' }}>
                                    <p style={{ margin: '0 0 2px 0' }}>
                                        {`${index + 1} `}.
                                        "<a
                                            href={citation.entryTags.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ marginRight: '0px' }}
                                        >
                                            <strong>{citation.entryTags.title}</strong>
                                        </a>"
                                        <a
                                            href={citation.entryTags.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ marginLeft: '3px' }}
                                        >
                                            {citation.entryTags.doi}
                                        </a>
                                    </p>

                                    <p
                                        style={{ margin: '0 0 2px 0' }}
                                        dangerouslySetInnerHTML={{
                                            __html: citation.entryTags.author.replace(
                                                /Kyriakos Lotidis/g,
                                                '<strong>Kyriakos Lotidis</strong>'
                                            ),
                                        }}
                                    />

                                    <p style={{ margin: '0' }}>
                                        {citation.entryTags.conference && <strong>{citation.entryTags.conference}</strong>}
                                        {citation.entryTags.conference && citation.entryTags.booktitle && ', '}
                                        {citation.entryTags.booktitle && citation.entryTags.booktitle}
                                        {(citation.entryTags.conference || citation.entryTags.booktitle) && citation.entryTags.year && ', '}
                                        {citation.entryTags.year && citation.entryTags.year}
                                        {citation.entryTags.note && <> <strong>{citation.entryTags.note}</strong></>}
                                    </p>
                                </div>

                            ))}
                    </div>
                    <div style={{ marginBottom: "1em" }} /> {/* Empty line */}

                </div>
            </div>
        </div>
    );
}
