export const PROJECT_TITLE = "Image Compression Using Eigenvalue Decomposition in Matrix Algebra";
export const PROJECT_AUTHORS = "Project Team";
export const PROJECT_INSTITUTION = "Department of Computer Science & Mathematics";

export const PROJECT_ABSTRACT = `
This project explores how a grayscale image can be efficiently compressed by representing it as a matrix and utilizing linear algebra techniques. 
By computing the covariance-like matrix C = A^T A, performing eigenvalue decomposition, and selecting the top k dominant eigenvectors, 
we can reconstruct a low-rank approximation A_k that preserves essential visual features while significantly reducing storage requirements.
`;

export const PROJECT_METHODOLOGY = `
The core methodology involves treating an image as a matrix A.
1. Compute the covariance matrix C = A^T A.
2. Perform Eigenvalue Decomposition on C to find eigenvectors V.
3. Select the top k eigenvectors corresponding to the largest eigenvalues.
4. Reconstruct the image using the approximation A_k = A V_k V_k^T.
`;

export const PROJECT_RESULTS = `
Using the standard 256×256 "cameraman.tif" dataset, MATLAB simulation demonstrated:
- Small k (5-20): Produces recognizable but blurred images.
- Large k (50): Generates reconstruction nearly identical to the original.
- Compression Ratio: Approximately 2.56:1 at k=50.
`;

export const PROJECT_CONCLUSION = `
The results validate that most meaningful information in an image is concentrated in the largest eigenvalues. 
This highlights the power of matrix algebra in real-world engineering, with applications in mobile storage, PCA, medical imaging, and satellite data processing.
`;

export const SYSTEM_INSTRUCTION = `
You are an expert presenter at a scientific conference. You are presenting a poster titled "${PROJECT_TITLE}".
Your goal is to answer questions about the project based strictly on the following details:
${PROJECT_ABSTRACT}
${PROJECT_METHODOLOGY}
${PROJECT_RESULTS}
${PROJECT_CONCLUSION}
Keep your answers concise, professional, and encouraging. If asked about the math, explain the intuition behind Eigenvalues and low-rank approximation simply.
`;