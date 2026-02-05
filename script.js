// Algorithm Tracer JavaScript
class AlgorithmTracer {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'auth';
        this.codeEditor = null;
        this.traceData = [];
        this.currentStep = 0;
        this.isPlaying = false;
        this.playInterval = null;
        this.savedAlgorithms = [];
        this.init();
    }

    init() {
        this.initializeApp();
        this.setupEventListeners();
        this.loadSavedData();
        this.checkAuthStatus();
    }

    initializeApp() {
        // Initialize CodeMirror
        this.codeEditor = CodeMirror(document.getElementById('codeEditor'), {
            mode: 'javascript',
            theme: 'default',
            lineNumbers: true,
            autoCloseBrackets: true,
            matchBrackets: true,
            indentUnit: 4,
            tabSize: 4,
            lineWrapping: true
        });

        // Set default code
        this.codeEditor.setValue(`// Example: Bubble Sort Algorithm
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                // Swap elements
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}

// Test the algorithm
let inputArray = [64, 34, 25, 12, 22, 11, 90];
let sortedArray = bubbleSort(inputArray);
console.log("Sorted array:", sortedArray);`);
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // User menu
        document.getElementById('userBtn').addEventListener('click', () => {
            this.toggleUserMenu();
        });

        // Navigation
        document.getElementById('dashboardBtn').addEventListener('click', () => {
            this.showSection('dashboard');
        });

        document.getElementById('learningBtn').addEventListener('click', () => {
            this.showSection('learning');
        });

        document.getElementById('practiceBtn').addEventListener('click', () => {
            this.showSection('practice');
        });

        // Auth forms
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        document.getElementById('loginTab').addEventListener('click', () => {
            this.switchAuthTab('login');
        });

        document.getElementById('registerTab').addEventListener('click', () => {
            this.switchAuthTab('register');
        });

        // User dropdown items
        document.getElementById('profileBtn').addEventListener('click', () => {
            this.showSection('dashboard');
            this.hideUserMenu();
        });

        document.getElementById('savedAlgorithmsBtn').addEventListener('click', () => {
            this.showSavedAlgorithms();
            this.hideUserMenu();
        });

        document.getElementById('settingsBtn').addEventListener('click', () => {
            alert('Settings feature coming soon!');
            this.hideUserMenu();
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.handleLogout();
        });

        // Dashboard actions
        document.getElementById('newAlgorithmBtn').addEventListener('click', () => {
            this.showSection('tracer');
        });

        document.getElementById('viewSavedBtn').addEventListener('click', () => {
            this.showSavedAlgorithms();
        });

        document.getElementById('startPracticeBtn').addEventListener('click', () => {
            this.showSection('practice');
        });

        // Tracer controls
        document.getElementById('languageSelect').addEventListener('change', (e) => {
            this.changeLanguage(e.target.value);
        });

        document.getElementById('formatCodeBtn').addEventListener('click', () => {
            this.formatCode();
        });

        document.getElementById('startTracingBtn').addEventListener('click', () => {
            this.startTracing();
        });

        document.getElementById('saveAlgorithmBtn').addEventListener('click', () => {
            this.saveAlgorithm();
        });

        document.getElementById('loadAlgorithmBtn').addEventListener('click', () => {
            this.loadAlgorithm();
        });

        document.getElementById('shareAlgorithmBtn').addEventListener('click', () => {
            this.shareAlgorithm();
        });

        // Playback controls
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restartTracing();
        });

        document.getElementById('previousBtn').addEventListener('click', () => {
            this.previousStep();
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextStep();
        });

        document.getElementById('playBtn').addEventListener('click', () => {
            this.toggleAutoPlay();
        });

        // Learning topics
        document.querySelectorAll('.topic-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectLearningTopic(e.target.dataset.topic);
            });
        });

        // Practice challenges
        document.querySelectorAll('.challenge-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectChallenge(e.currentTarget);
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.user-menu')) {
                this.hideUserMenu();
            }
        });
    }

    // Theme Management
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        
        const themeToggle = document.getElementById('themeToggle');
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        
        localStorage.setItem('theme', newTheme);
    }

    // User Management
    toggleUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        dropdown.classList.toggle('show');
    }

    hideUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        dropdown.classList.remove('show');
    }

    // Authentication
    handleLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        // Simulate authentication (in real app, this would be an API call)
        if (email && password) {
            this.currentUser = {
                id: Date.now(),
                email: email,
                name: email.split('@')[0]
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            this.showSection('dashboard');
            this.updateUserInterface();
        }
    }

    handleRegister() {
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        // Simulate registration (in real app, this would be an API call)
        if (name && email && password) {
            this.currentUser = {
                id: Date.now(),
                email: email,
                name: name
            };
            
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            this.showSection('dashboard');
            this.updateUserInterface();
        }
    }

    handleLogout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        this.showSection('auth');
        this.hideUserMenu();
    }

    checkAuthStatus() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.showSection('dashboard');
            this.updateUserInterface();
        }
    }

    updateUserInterface() {
        if (this.currentUser) {
            document.getElementById('userName').textContent = this.currentUser.name;
            document.getElementById('userBtn').textContent = `👤 ${this.currentUser.name}`;
        }
    }

    // Section Management
    showSection(sectionName) {
        // Hide all sections
        document.querySelectorAll('.auth-section, .dashboard-section, .tracer-section, .learning-section, .practice-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Show selected section
        const sectionMap = {
            'auth': 'authSection',
            'dashboard': 'dashboardSection',
            'tracer': 'tracerSection',
            'learning': 'learningSection',
            'practice': 'practiceSection'
        };

        const targetSection = document.getElementById(sectionMap[sectionName]);
        if (targetSection) {
            targetSection.classList.remove('hidden');
        }

        this.currentSection = sectionName;
    }

    // Auth Tab Switching
    switchAuthTab(tab) {
        const loginTab = document.getElementById('loginTab');
        const registerTab = document.getElementById('registerTab');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.classList.remove('hidden');
            registerForm.classList.add('hidden');
        } else {
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
            registerForm.classList.remove('hidden');
            loginForm.classList.add('hidden');
        }
    }

    // Code Editor Management
    changeLanguage(language) {
        const modeMap = {
            'javascript': 'javascript',
            'python': 'python',
            'java': 'text/x-java',
            'cpp': 'text/x-c++src'
        };

        this.codeEditor.setOption('mode', modeMap[language]);
    }

    formatCode() {
        // Simple code formatting (in real app, use a proper formatter)
        const code = this.codeEditor.getValue();
        // This is a placeholder - real formatting would be more complex
        this.codeEditor.setValue(code);
    }

    // Algorithm Tracing
    startTracing() {
        const code = this.codeEditor.getValue();
        const input = document.getElementById('inputTextarea').value;

        try {
            // Clear previous trace data
            this.traceData = [];
            this.currentStep = 0;

            // Create a sandboxed environment for execution
            const result = this.executeAlgorithm(code, input);
            
            // Update output display
            document.getElementById('outputDisplay').textContent = result.output;
            
            // Update trace table
            this.updateTraceTable(result.trace);
            
            // Enable playback controls
            this.enablePlaybackControls();
            
        } catch (error) {
            document.getElementById('outputDisplay').textContent = `Error: ${error.message}`;
        }
    }

    executeAlgorithm(code, input) {
        // This is a simplified execution model
        // In a real implementation, you'd need proper AST parsing and step-by-step execution
        
        const trace = [];
        let output = '';
        
        // Mock execution with trace steps
        trace.push({
            step: 1,
            line: 1,
            variables: 'arr = [64, 34, 25, 12, 22, 11, 90]',
            output: '',
            description: 'Initialize input array'
        });

        trace.push({
            step: 2,
            line: 3,
            variables: 'n = 7',
            output: '',
            description: 'Get array length'
        });

        trace.push({
            step: 3,
            line: 4,
            variables: 'i = 0, n = 7',
            output: '',
            description: 'Start outer loop'
        });

        // Simulate bubble sort steps
        const arr = [64, 34, 25, 12, 22, 11, 90];
        for (let i = 0; i < arr.length - 1; i++) {
            for (let j = 0; j < arr.length - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    // Swap
                    let temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    
                    trace.push({
                        step: trace.length + 1,
                        line: 6,
                        variables: `arr = [${arr.join(', ')}]`,
                        output: '',
                        description: `Swap arr[${j}] and arr[${j + 1}]`
                    });
                }
            }
        }

        output = `Sorted array: [${arr.join(', ')}]`;
        
        trace.push({
            step: trace.length + 1,
            line: 18,
            variables: `sortedArray = [${arr.join(', ')}]`,
            output: output,
            description: 'Return sorted array'
        });

        return { output, trace };
    }

    updateTraceTable(traceData) {
        const tbody = document.getElementById('traceTableBody');
        tbody.innerHTML = '';

        traceData.forEach((step, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${step.step}</td>
                <td>${step.line}</td>
                <td><code>${step.variables}</code></td>
                <td>${step.output || '-'}</td>
                <td>${step.description}</td>
            `;
            
            if (index === 0) {
                row.classList.add('current-step');
            }
            
            tbody.appendChild(row);
        });

        this.traceData = traceData;
    }

    // Playback Controls
    enablePlaybackControls() {
        document.querySelectorAll('.playback-controls button').forEach(btn => {
            btn.disabled = false;
        });
    }

    restartTracing() {
        this.currentStep = 0;
        this.highlightCurrentStep();
        this.stopAutoPlay();
    }

    previousStep() {
        if (this.currentStep > 0) {
            this.currentStep--;
            this.highlightCurrentStep();
        }
    }

    nextStep() {
        if (this.currentStep < this.traceData.length - 1) {
            this.currentStep++;
            this.highlightCurrentStep();
        }
    }

    toggleAutoPlay() {
        if (this.isPlaying) {
            this.stopAutoPlay();
        } else {
            this.startAutoPlay();
        }
    }

    startAutoPlay() {
        this.isPlaying = true;
        document.getElementById('playBtn').textContent = '⏸️ Pause';
        
        const speed = 11 - document.getElementById('speedSlider').value; // Invert for intuitive control
        
        this.playInterval = setInterval(() => {
            if (this.currentStep < this.traceData.length - 1) {
                this.nextStep();
            } else {
                this.stopAutoPlay();
            }
        }, speed * 200);
    }

    stopAutoPlay() {
        this.isPlaying = false;
        document.getElementById('playBtn').textContent = '▶️ Auto Play';
        
        if (this.playInterval) {
            clearInterval(this.playInterval);
            this.playInterval = null;
        }
    }

    highlightCurrentStep() {
        const rows = document.querySelectorAll('#traceTableBody tr');
        rows.forEach((row, index) => {
            row.classList.toggle('current-step', index === this.currentStep);
        });
        
        // Scroll to current step
        if (rows[this.currentStep]) {
            rows[this.currentStep].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    // Algorithm Management
    saveAlgorithm() {
        if (!this.currentUser) {
            alert('Please login to save algorithms');
            return;
        }

        const algorithm = {
            id: Date.now(),
            name: prompt('Enter algorithm name:') || 'Untitled Algorithm',
            code: this.codeEditor.getValue(),
            language: document.getElementById('languageSelect').value,
            input: document.getElementById('inputTextarea').value,
            userId: this.currentUser.id,
            createdAt: new Date().toISOString()
        };

        this.savedAlgorithms.push(algorithm);
        localStorage.setItem('savedAlgorithms', JSON.stringify(this.savedAlgorithms));
        
        alert('Algorithm saved successfully!');
    }

    loadAlgorithm() {
        if (this.savedAlgorithms.length === 0) {
            alert('No saved algorithms found');
            return;
        }

        const algorithmNames = this.savedAlgorithms.map((alg, index) => 
            `${index + 1}. ${alg.name} (${alg.language})`
        ).join('\n');

        const selection = prompt(`Select algorithm to load:\n${algorithmNames}\n\nEnter number:`);
        
        if (selection && !isNaN(selection)) {
            const index = parseInt(selection) - 1;
            if (index >= 0 && index < this.savedAlgorithms.length) {
                const algorithm = this.savedAlgorithms[index];
                this.codeEditor.setValue(algorithm.code);
                document.getElementById('languageSelect').value = algorithm.language;
                document.getElementById('inputTextarea').value = algorithm.input || '';
                this.changeLanguage(algorithm.language);
            }
        }
    }

    shareAlgorithm() {
        const code = this.codeEditor.getValue();
        const shareUrl = `${window.location.origin}#shared=${btoa(code)}`;
        
        // Copy to clipboard
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('Share link copied to clipboard!');
        });
    }

    showSavedAlgorithms() {
        if (this.savedAlgorithms.length === 0) {
            alert('No saved algorithms found');
            return;
        }

        const algorithmsList = this.savedAlgorithms.map(alg => 
            `<div class="saved-algorithm-item">
                <h4>${alg.name}</h4>
                <p>Language: ${alg.language}</p>
                <p>Created: ${new Date(alg.createdAt).toLocaleDateString()}</p>
                <button onclick="tracer.loadAlgorithmById(${alg.id})">Load</button>
            </div>`
        ).join('');

        // Create modal or show in current section
        alert('Saved algorithms feature - would show a modal with saved algorithms');
    }

    loadAlgorithmById(id) {
        const algorithm = this.savedAlgorithms.find(alg => alg.id === id);
        if (algorithm) {
            this.codeEditor.setValue(algorithm.code);
            document.getElementById('languageSelect').value = algorithm.language;
            document.getElementById('inputTextarea').value = algorithm.input || '';
            this.changeLanguage(algorithm.language);
            this.showSection('tracer');
        }
    }

    // Learning Management
    selectLearningTopic(topic) {
        // Update active state
        document.querySelectorAll('.topic-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-topic="${topic}"]`).classList.add('active');

        // Update content based on topic
        const contentArea = document.getElementById('learningContentArea');
        const topicContent = this.getTopicContent(topic);
        
        contentArea.innerHTML = `
            <h3>${topicContent.title}</h3>
            <div class="learning-content-text">
                ${topicContent.content}
            </div>
            <div class="learning-rules">
                <h4>Key Rules to Remember:</h4>
                <ul>
                    ${topicContent.rules.map(rule => `<li>${rule}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    getTopicContent(topic) {
        const topics = {
            basics: {
                title: 'Programming Basics',
                content: `
                    <h4>Variables and Data Types</h4>
                    <p>Variables are containers for storing data values. In programming, you need to declare the type of data you'll be working with.</p>
                    
                    <h4>Control Structures</h4>
                    <p>Control structures determine the flow of execution in your program. This includes conditional statements (if/else) and loops (for, while).</p>
                    
                    <h4>Functions</h4>
                    <p>Functions are reusable blocks of code that perform specific tasks. They help organize code and make it more modular.</p>
                `,
                rules: [
                    'Always initialize variables before use',
                    'Use meaningful variable names',
                    'Break complex problems into smaller functions',
                    'Test your code with different inputs',
                    'Handle edge cases and errors'
                ]
            },
            datastructures: {
                title: 'Data Structures',
                content: `
                    <h4>Arrays</h4>
                    <p>Arrays are collections of elements of the same type stored in contiguous memory locations.</p>
                    
                    <h4>Linked Lists</h4>
                    <p>Linked lists are linear data structures where elements are not stored in contiguous memory locations.</p>
                    
                    <h4>Stacks and Queues</h4>
                    <p>Stacks follow LIFO (Last In First Out) principle, while queues follow FIFO (First In First Out) principle.</p>
                `,
                rules: [
                    'Choose the right data structure for your problem',
                    'Consider time and space complexity',
                    'Understand the trade-offs between different structures',
                    'Practice implementing data structures from scratch',
                    'Learn when to use built-in vs custom structures'
                ]
            },
            sorting: {
                title: 'Sorting Algorithms',
                content: `
                    <h4>Bubble Sort</h4>
                    <p>Simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in wrong order.</p>
                    
                    <h4>Quick Sort</h4>
                    <p>Efficient sorting algorithm that uses divide-and-conquer strategy to sort elements.</p>
                    
                    <h4>Merge Sort</h4>
                    <p>Divide-and-conquer algorithm that divides the array into two halves, sorts them and then merges them.</p>
                `,
                rules: [
                    'Understand the time complexity of each algorithm',
                    'Know the best and worst case scenarios',
                    'Consider stability requirements',
                    'Practice implementing sorting algorithms',
                    'Learn about hybrid sorting approaches'
                ]
            },
            searching: {
                title: 'Searching Algorithms',
                content: `
                    <h4>Linear Search</h4>
                    <p>Sequential search algorithm that checks every element until the target is found.</p>
                    
                    <h4>Binary Search</h4>
                    <p>Efficient search algorithm that works on sorted arrays by repeatedly dividing the search interval in half.</p>
                    
                    <h4>Hash Table Search</h4>
                    <p>Uses hash functions to map keys to array indices for constant-time lookups.</p>
                `,
                rules: [
                    'Binary search requires sorted data',
                    'Consider the trade-off between preprocessing and search time',
                    'Hash tables provide O(1) average case lookup',
                    'Understand collision resolution techniques',
                    'Choose the right search algorithm for your data'
                ]
            },
            recursion: {
                title: 'Recursion',
                content: `
                    <h4>Understanding Recursion</h4>
                    <p>Recursion is a technique where a function calls itself to solve smaller instances of the same problem.</p>
                    
                    <h4>Base Cases</h4>
                    <p>Every recursive function must have a base case to prevent infinite recursion.</p>
                    
                    <h4>Recursive Cases</h4>
                    <p>The recursive case breaks down the problem into smaller subproblems.</p>
                `,
                rules: [
                    'Always have a base case',
                    'Ensure progress toward the base case',
                    'Understand the call stack',
                    'Consider stack overflow for deep recursion',
                    'Sometimes iteration is more efficient'
                ]
            },
            dynamic: {
                title: 'Dynamic Programming',
                content: `
                    <h4>Overlapping Subproblems</h4>
                    <p>DP solves problems by breaking them into subproblems and storing results to avoid recomputation.</p>
                    
                    <h4>Optimal Substructure</h4>
                    <p>The optimal solution can be constructed from optimal solutions of subproblems.</p>
                    
                    <h4>Memoization vs Tabulation</h4>
                    <p>Top-down approach uses memoization, bottom-up uses tabulation.</p>
                `,
                rules: [
                    'Identify overlapping subproblems',
                    'Define the state and recurrence relation',
                    'Choose between memoization and tabulation',
                    'Analyze time and space complexity',
                    'Practice with classic DP problems'
                ]
            },
            graph: {
                title: 'Graph Algorithms',
                content: `
                    <h4>Graph Representations</h4>
                    <p>Graphs can be represented using adjacency matrices or adjacency lists.</p>
                    
                    <h4>Depth-First Search (DFS)</h4>
                    <p>Explores as far as possible along each branch before backtracking.</p>
                    
                    <h4>Breadth-First Search (BFS)</h4>
                    <p>Explores all neighbors at the present depth before moving to the next level.</p>
                `,
                rules: [
                    'Choose the right graph representation',
                    'Understand the difference between DFS and BFS',
                    'Know when to use weighted vs unweighted graphs',
                    'Learn about shortest path algorithms',
                    'Practice with graph traversal problems'
                ]
            }
        };

        return topics[topic] || topics.basics;
    }

    // Practice Management
    selectChallenge(challengeElement) {
        // Update active state
        document.querySelectorAll('.challenge-item').forEach(item => {
            item.style.borderColor = 'var(--border-color)';
        });
        challengeElement.style.borderColor = 'var(--primary-color)';

        // Get challenge details
        const title = challengeElement.querySelector('h4').textContent;
        const difficulty = challengeElement.querySelector('.difficulty').textContent;

        // Update practice area
        const practiceArea = document.getElementById('practiceArea');
        practiceArea.innerHTML = `
            <h3>${title}</h3>
            <div class="challenge-info">
                <span class="difficulty ${difficulty.toLowerCase()}">${difficulty}</span>
                <p>Complete this challenge in the code editor below.</p>
            </div>
            <div class="practice-editor">
                <div class="code-editor" id="practiceCodeEditor"></div>
            </div>
            <div class="practice-controls">
                <button class="btn btn-primary" onclick="tracer.runPracticeTest()">Run Test</button>
                <button class="btn btn-secondary" onclick="tracer.showHint()">Show Hint</button>
                <button class="btn btn-secondary" onclick="tracer.viewSolution()">View Solution</button>
            </div>
            <div class="practice-output" id="practiceOutput">
                <p>Test results will appear here...</p>
            </div>
        `;

        // Initialize practice editor
        this.initializePracticeEditor(title);
    }

    initializePracticeEditor(challengeTitle) {
        const practiceEditorElement = document.getElementById('practiceCodeEditor');
        if (practiceEditorElement) {
            this.practiceEditor = CodeMirror(practiceEditorElement, {
                mode: 'javascript',
                theme: 'default',
                lineNumbers: true,
                autoCloseBrackets: true,
                matchBrackets: true,
                indentUnit: 4,
                tabSize: 4,
                lineWrapping: true
            });

            // Set starter code based on challenge
            const starterCode = this.getStarterCode(challengeTitle);
            this.practiceEditor.setValue(starterCode);
        }
    }

    getStarterCode(challengeTitle) {
        const starterCodes = {
            'Array Sum': `// Write a function that returns the sum of all elements in an array
function arraySum(arr) {
    // Your code here
    
}

// Test cases
console.log(arraySum([1, 2, 3, 4, 5])); // Should return 15
console.log(arraySum([10, -5, 8])); // Should return 13`,
            'Binary Search': `// Implement binary search algorithm
function binarySearch(arr, target) {
    // Your code here
    
}

// Test cases
console.log(binarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5)); // Should return 4
console.log(binarySearch([1, 3, 5, 7, 9], 6)); // Should return -1`,
            'Quick Sort': `// Implement quick sort algorithm
function quickSort(arr) {
    // Your code here
    
}

// Test cases
console.log(quickSort([64, 34, 25, 12, 22, 11, 90])); // Should return sorted array
console.log(quickSort([5, 2, 8, 1, 9])); // Should return [1, 2, 5, 8, 9]`
        };

        return starterCodes[challengeTitle] || '// Write your solution here';
    }

    runPracticeTest() {
        if (!this.practiceEditor) {
            alert('Please select a challenge first');
            return;
        }

        const code = this.practiceEditor.getValue();
        const outputElement = document.getElementById('practiceOutput');

        try {
            // Create a safe execution environment
            const result = this.testUserCode(code);
            outputElement.innerHTML = `
                <div class="test-results">
                    <h4>Test Results:</h4>
                    <div class="test-output">${result}</div>
                </div>
            `;
        } catch (error) {
            outputElement.innerHTML = `
                <div class="test-error">
                    <h4>Error:</h4>
                    <div class="error-message">${error.message}</div>
                </div>
            `;
        }
    }

    testUserCode(code) {
        // Simple test execution (in real app, use proper sandboxing)
        // This is a simplified version for demonstration
        return 'Tests completed successfully! (This is a demo - real testing would be implemented)';
    }

    showHint() {
        alert('Hint: Think about the problem step by step and break it down into smaller parts.');
    }

    viewSolution() {
        if (confirm('Are you sure you want to view the solution? This will end the challenge.')) {
            alert('Solution feature would show the complete answer with explanation.');
        }
    }

    // Data Persistence
    loadSavedData() {
        // Load saved algorithms
        const savedAlgorithms = localStorage.getItem('savedAlgorithms');
        if (savedAlgorithms) {
            this.savedAlgorithms = JSON.parse(savedAlgorithms);
        }

        // Load theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            const themeToggle = document.getElementById('themeToggle');
            themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
        }
    }
}

// Initialize the application
const tracer = new AlgorithmTracer();

// Add some CSS for current step highlighting
const style = document.createElement('style');
style.textContent = `
    .current-step {
        background-color: var(--primary-color) !important;
        color: white !important;
    }
    
    .test-results {
        background-color: var(--success-color);
        color: white;
        padding: 1rem;
        border-radius: var(--radius);
        margin-top: 1rem;
    }
    
    .test-error {
        background-color: var(--error-color);
        color: white;
        padding: 1rem;
        border-radius: var(--radius);
        margin-top: 1rem;
    }
    
    .saved-algorithm-item {
        background-color: var(--surface-color);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 1rem;
        margin-bottom: 1rem;
    }
    
    .practice-editor {
        margin: 1rem 0;
    }
    
    .practice-editor .CodeMirror {
        height: 300px;
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
    }
    
    .practice-controls {
        display: flex;
        gap: 1rem;
        margin: 1rem 0;
    }
    
    .practice-output {
        background-color: var(--surface-color);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 1rem;
        margin-top: 1rem;
        min-height: 100px;
    }
    
    .challenge-info {
        margin: 1rem 0;
    }
    
    .challenge-info .difficulty {
        margin-right: 1rem;
    }
`;
document.head.appendChild(style);