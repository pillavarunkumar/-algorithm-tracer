// Algorithm Tracer JavaScript - Exact Match to Reference Website
class AlgorithmTracer {
    constructor() {
        this.currentUser = null;
        this.currentSection = 'auth';
        this.algorithm = null;
        this.executionState = null;
        this.currentStep = 0;
        this.isPlaying = false;
        this.playInterval = null;
        this.savedAlgorithms = [];
        this.variables = new Map();
        this.output = [];
        this.init();
    }

    init() {
        this.initializeApp();
        this.setupEventListeners();
        this.loadSavedData();
        this.checkAuthStatus();
    }

    initializeApp() {
        // Initialize the application
        console.log('Algorithm Tracer initialized');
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

        // Tracer controls - Input Screen
        document.getElementById('loadExampleBtn').addEventListener('click', () => {
            this.loadExampleAlgorithm();
        });

        document.getElementById('clearBtn').addEventListener('click', () => {
            this.clearAlgorithmInput();
        });

        document.getElementById('saveAlgorithmBtn').addEventListener('click', () => {
            this.saveAlgorithm();
        });

        document.getElementById('startTracingBtn').addEventListener('click', () => {
            this.startTracing();
        });

        // Tracer controls - Execution Screen
        document.getElementById('newCodeBtn').addEventListener('click', () => {
            this.returnToInput();
        });

        document.getElementById('clearOutputBtn').addEventListener('click', () => {
            this.clearOutput();
        });

        document.getElementById('submitInputBtn').addEventListener('click', () => {
            this.submitVariableInput();
        });

        document.getElementById('variableInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.submitVariableInput();
            }
        });

        // Playback controls
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restartExecution();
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

        // Error handling
        document.getElementById('closeErrorBtn').addEventListener('click', () => {
            this.hideError();
        });

        // Learning topics
        document.querySelectorAll('.command-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.selectLearningTopic(e.target.dataset.command);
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

        // Simulate authentication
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

        // Simulate registration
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

    // Algorithm Tracer - Core Functionality

    // Load Example Algorithm
    loadExampleAlgorithm() {
        const exampleAlgorithm = `step-1: start
step-2: read Number
step-3: if (Number > 0):
          print "Positive"
step-4: if (Number < 0):
          print "Negative"
step-5: if (Number == 0):
          print "Zero"
step-6: print "Done"
step-7: stop`;
        
        document.getElementById('algorithmInput').value = exampleAlgorithm;
    }

    // Clear Algorithm Input
    clearAlgorithmInput() {
        document.getElementById('algorithmInput').value = '';
    }

    // Start Tracing
    startTracing() {
        const algorithmText = document.getElementById('algorithmInput').value.trim();
        
        if (!algorithmText) {
            this.showError('Please enter an algorithm');
            return;
        }

        try {
            // Parse and validate algorithm
            this.algorithm = this.parseAlgorithm(algorithmText);
            
            // Initialize execution state
            this.initializeExecution();
            
            // Switch to execution screen
            this.showExecutionScreen();
            
            // Display algorithm
            this.displayAlgorithm();
            
            // Initialize trace table
            this.initializeTraceTable();
            
            // Start execution
            this.executeStep();
            
        } catch (error) {
            this.showError(error.message);
        }
    }

    // Parse Algorithm
    parseAlgorithm(text) {
        const lines = text.split('\n').map(line => line.trim()).filter(line => line);
        const algorithm = {
            steps: [],
            variables: new Set(),
            maxStep: 0
        };

        let stepNumber = 1;
        let inIfBlock = false;
        let ifBlockStep = 0;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            
            // Check if this is an indented if block line
            if (line.startsWith('          ') || line.startsWith('           ')) {
                if (!inIfBlock) {
                    throw new Error(`Unexpected indentation at line ${i + 1}`);
                }
                
                const indentedCommand = line.trim();
                const subStep = {
                    type: 'substep',
                    step: ifBlockStep,
                    subStep: String.fromCharCode(97 + algorithm.steps[algorithm.steps.length - 1].subSteps.length), // a, b, c...
                    command: indentedCommand,
                    lineNumber: i + 1
                };
                
                algorithm.steps[algorithm.steps.length - 1].subSteps.push(subStep);
                continue;
            }

            // Parse regular step
            const stepMatch = line.match(/^step-(\d+):\s*(.+)$/);
            if (!stepMatch) {
                throw new Error(`Invalid step format at line ${i + 1}. Expected format: step-N: command`);
            }

            const currentStep = parseInt(stepMatch[1]);
            const command = stepMatch[2];

            // Validate step sequence
            if (currentStep !== stepNumber) {
                throw new Error(`Step sequence error at line ${i + 1}. Expected step-${stepNumber}, found step-${currentStep}`);
            }

            // Parse command
            const parsedCommand = this.parseCommand(command, currentStep);
            
            const step = {
                type: 'step',
                step: currentStep,
                command: parsedCommand,
                subSteps: [],
                lineNumber: i + 1
            };

            // Check if this is an if block
            if (parsedCommand.type === 'if') {
                inIfBlock = true;
                ifBlockStep = currentStep;
            } else {
                inIfBlock = false;
            }

            algorithm.steps.push(step);
            algorithm.maxStep = Math.max(algorithm.maxStep, currentStep);
            stepNumber++;
        }

        // Validate algorithm structure
        this.validateAlgorithm(algorithm);

        return algorithm;
    }

    // Parse Command
    parseCommand(command, stepNumber) {
        // Start command
        if (command === 'start') {
            return { type: 'start' };
        }

        // Stop command
        if (command === 'stop') {
            return { type: 'stop' };
        }

        // Print command
        const printMatch = command.match(/^print\s+(.+)$/);
        if (printMatch) {
            return { type: 'print', expression: printMatch[1] };
        }

        // Read command
        const readMatch = command.match(/^read\s+(\w+)$/);
        if (readMatch) {
            const variable = readMatch[1];
            this.validateVariableName(variable);
            return { type: 'read', variable: variable };
        }

        // Goto command
        const gotoMatch = command.match(/^goto\s+step-(\d+)$/);
        if (gotoMatch) {
            return { type: 'goto', targetStep: parseInt(gotoMatch[1]) };
        }

        // If command
        const ifMatch = command.match(/^if\s*\((.+)\):\s*$/);
        if (ifMatch) {
            return { type: 'if', condition: ifMatch[1] };
        }

        // Assignment command
        const assignMatch = command.match(/^(\w+)\s*=\s*(.+)$/);
        if (assignMatch) {
            const variable = assignMatch[1];
            this.validateVariableName(variable);
            return { type: 'assign', variable: variable, expression: assignMatch[2] };
        }

        throw new Error(`Unknown command: ${command}`);
    }

    // Validate Variable Name
    validateVariableName(name) {
        // Must be PascalCase
        if (!/^[A-Z][a-zA-Z0-9]*$/.test(name)) {
            throw new Error(`Variable name "${name}" must be PascalCase (start with uppercase letter)`);
        }

        // Maximum 42 characters
        if (name.length > 42) {
            throw new Error(`Variable name "${name}" exceeds maximum length of 42 characters`);
        }
    }

    // Validate Algorithm
    validateAlgorithm(algorithm) {
        if (algorithm.steps.length === 0) {
            throw new Error('Algorithm cannot be empty');
        }

        // First step must be start
        if (algorithm.steps[0].command.type !== 'start') {
            throw new Error('First step must be "start"');
        }

        // Last step must be stop
        if (algorithm.steps[algorithm.steps.length - 1].command.type !== 'stop') {
            throw new Error('Last step must be "stop"');
        }

        // Check for maximum 6 variables
        const variableNames = new Set();
        for (const step of algorithm.steps) {
            if (step.command.type === 'read') {
                variableNames.add(step.command.variable);
            }
            if (step.command.type === 'assign') {
                variableNames.add(step.command.variable);
            }
        }

        if (variableNames.size > 6) {
            throw new Error('Algorithm cannot use more than 6 variables');
        }
    }

    // Initialize Execution
    initializeExecution() {
        this.executionState = {
            currentStepIndex: 0,
            currentSubStepIndex: 0,
            variables: new Map(),
            output: [],
            isPaused: false,
            waitingForInput: false,
            inputVariable: null,
            traceData: []
        };
        
        this.currentStep = 0;
        this.variables.clear();
        this.output = [];
    }

    // Show Execution Screen
    showExecutionScreen() {
        document.getElementById('inputScreen').classList.add('hidden');
        document.getElementById('executionScreen').classList.remove('hidden');
    }

    // Return to Input Screen
    returnToInput() {
        document.getElementById('executionScreen').classList.add('hidden');
        document.getElementById('inputScreen').classList.remove('hidden');
        this.stopAutoPlay();
    }

    // Display Algorithm
    displayAlgorithm() {
        const codeDisplay = document.getElementById('codeDisplay');
        let html = '';

        for (let i = 0; i < this.algorithm.steps.length; i++) {
            const step = this.algorithm.steps[i];
            const stepClass = i === 0 ? 'code-line current' : 'code-line';
            
            html += `<div class="${stepClass}" data-step="${i}">`;
            html += `step-${step.step}: ${this.formatCommand(step.command)}`;
            html += `</div>`;

            // Add sub-steps for if blocks
            if (step.subSteps.length > 0) {
                for (let j = 0; j < step.subSteps.length; j++) {
                    const subStep = step.subSteps[j];
                    const subStepClass = i === 0 && j === 0 ? 'code-line current' : 'code-line';
                    html += `<div class="${subStepClass}" data-step="${i}" data-substep="${j}">`;
                    html += `          ${subStep.command}`;
                    html += `</div>`;
                }
            }
        }

        codeDisplay.innerHTML = html;
    }

    // Format Command for Display
    formatCommand(command) {
        switch (command.type) {
            case 'start':
                return 'start';
            case 'stop':
                return 'stop';
            case 'print':
                return `print ${command.expression}`;
            case 'read':
                return `read ${command.variable}`;
            case 'goto':
                return `goto step-${command.targetStep}`;
            case 'if':
                return `if (${command.condition}):`;
            case 'assign':
                return `${command.variable} = ${command.expression}`;
            default:
                return 'unknown';
        }
    }

    // Initialize Trace Table
    initializeTraceTable() {
        const traceHeader = document.getElementById('traceHeader');
        const traceTableBody = document.getElementById('traceTableBody');
        
        // Get all variable names
        const variableNames = new Set();
        for (const step of this.algorithm.steps) {
            if (step.command.type === 'read') {
                variableNames.add(step.command.variable);
            }
            if (step.command.type === 'assign') {
                variableNames.add(step.command.variable);
            }
        }

        // Build header
        let headerHtml = '<th>Step</th>';
        for (const variable of variableNames) {
            headerHtml += `<th>${variable}</th>`;
        }
        headerHtml += '<th>Output</th>';
        traceHeader.innerHTML = headerHtml;

        // Clear body
        traceTableBody.innerHTML = '';
    }

    // Execute Step
    executeStep() {
        if (this.executionState.currentStepIndex >= this.algorithm.steps.length) {
            this.executionComplete();
            return;
        }

        const step = this.algorithm.steps[this.executionState.currentStepIndex];
        const command = step.command;

        // Update current line highlighting
        this.updateCurrentLine(this.executionState.currentStepIndex, this.executionState.currentSubStepIndex);

        // Execute command
        try {
            const result = this.executeCommand(command);
            
            // Update trace table
            this.updateTraceTable(step, result);
            
            // Update console output
            if (result.output) {
                this.updateConsoleOutput(result.output);
            }

            // Move to next step
            this.moveToNextStep();

        } catch (error) {
            this.showError(error.message);
        }
    }

    // Execute Command
    executeCommand(command) {
        const result = {
            variables: new Map(this.executionState.variables),
            output: null
        };

        switch (command.type) {
            case 'start':
                // Initialize variables
                break;

            case 'stop':
                // Execution complete
                break;

            case 'print':
                const printValue = this.evaluateExpression(command.expression);
                result.output = printValue.toString();
                this.executionState.output.push(result.output);
                break;

            case 'read':
                // Pause execution and wait for input
                this.executionState.isPaused = true;
                this.executionState.waitingForInput = true;
                this.executionState.inputVariable = command.variable;
                this.showInputField(command.variable);
                return result;

            case 'goto':
                // Jump to target step
                const targetIndex = this.findStepIndex(command.targetStep);
                if (targetIndex === -1) {
                    throw new Error(`Cannot goto step-${command.targetStep}: step does not exist`);
                }
                this.executionState.currentStepIndex = targetIndex - 1; // -1 because we increment after
                break;

            case 'if':
                // Evaluate condition
                const conditionValue = this.evaluateExpression(command.condition);
                if (conditionValue !== 0 && conditionValue !== false && conditionValue !== '') {
                    // Condition is true, execute sub-steps
                    // Sub-steps will be handled in the main execution loop
                }
                break;

            case 'assign':
                const assignValue = this.evaluateExpression(command.expression);
                this.executionState.variables.set(command.variable, assignValue);
                result.variables.set(command.variable, assignValue);
                break;
        }

        return result;
    }

    // Evaluate Expression
    evaluateExpression(expression) {
        // Simple expression evaluator
        // Replace variables with their values
        let evalExpression = expression;
        
        // Find and replace variables
        for (const [variable, value] of this.executionState.variables) {
            const regex = new RegExp(`\\b${variable}\\b`, 'g');
            evalExpression = evalExpression.replace(regex, value);
        }

        // Handle string literals
        const stringMatches = evalExpression.match(/"([^"]*)"/g);
        if (stringMatches) {
            for (const match of stringMatches) {
                const stringValue = match.slice(1, -1); // Remove quotes
                evalExpression = evalExpression.replace(match, `"${stringValue}"`);
            }
        }

        try {
            // Use Function constructor for safe evaluation
            const result = new Function('return ' + evalExpression)();
            return result;
        } catch (error) {
            throw new Error(`Invalid expression: ${expression}`);
        }
    }

    // Find Step Index
    findStepIndex(stepNumber) {
        for (let i = 0; i < this.algorithm.steps.length; i++) {
            if (this.algorithm.steps[i].step === stepNumber) {
                return i;
            }
        }
        return -1;
    }

    // Update Current Line Highlighting
    updateCurrentLine(stepIndex, subStepIndex = 0) {
        // Remove all current highlighting
        document.querySelectorAll('.code-line').forEach(line => {
            line.classList.remove('current');
        });

        // Add highlighting to current line
        const currentLine = document.querySelector(`[data-step="${stepIndex}"][data-substep="${subStepIndex}"]`);
        if (currentLine) {
            currentLine.classList.add('current');
        } else {
            const stepLine = document.querySelector(`[data-step="${stepIndex}"]:not([data-substep])`);
            if (stepLine) {
                stepLine.classList.add('current');
            }
        }

        // Update step display
        const step = this.algorithm.steps[stepIndex];
        const stepLabel = subStepIndex > 0 ? `${step.step}${String.fromCharCode(96 + subStepIndex)}` : step.step.toString();
        document.getElementById('currentStepDisplay').textContent = `Step: ${stepLabel}`;
    }

    // Update Trace Table
    updateTraceTable(step, result) {
        const traceTableBody = document.getElementById('traceTableBody');
        
        // Create row
        const row = document.createElement('tr');
        
        // Step column
        const stepLabel = this.executionState.currentSubStepIndex > 0 ? 
            `${step.step}${String.fromCharCode(96 + this.executionState.currentSubStepIndex)}` : 
            step.step.toString();
        row.innerHTML = `<td>${stepLabel}</td>`;

        // Variable columns
        const variableNames = Array.from(this.executionState.variables.keys());
        for (const variable of variableNames) {
            const value = this.executionState.variables.get(variable) || '';
            row.innerHTML += `<td>${value}</td>`;
        }

        // Output column
        row.innerHTML += `<td>${result.output || ''}</td>`;

        traceTableBody.appendChild(row);

        // Auto-scroll to bottom
        const wrapper = document.querySelector('.trace-table-wrapper');
        wrapper.scrollTop = wrapper.scrollHeight;
    }

    // Update Console Output
    updateConsoleOutput(output) {
        const consoleDisplay = document.getElementById('consoleOutput');
        
        // Convert spaces to dots for visualization
        const visualOutput = output.replace(/ /g, '<span class="space-dot">·</span>');
        
        const line = document.createElement('div');
        line.className = 'console-line';
        line.innerHTML = visualOutput;
        
        consoleDisplay.appendChild(line);

        // Auto-scroll to bottom
        consoleDisplay.scrollTop = consoleDisplay.scrollHeight;
    }

    // Show Input Field
    showInputField(variableName) {
        document.getElementById('variableName').textContent = variableName;
        document.getElementById('inputFieldContainer').classList.remove('hidden');
        document.getElementById('variableInput').value = '';
        document.getElementById('variableInput').focus();
    }

    // Hide Input Field
    hideInputField() {
        document.getElementById('inputFieldContainer').classList.add('hidden');
    }

    // Submit Variable Input
    submitVariableInput() {
        const input = document.getElementById('variableInput').value;
        const variable = this.executionState.inputVariable;

        if (input.trim() === '') {
            return;
        }

        // Store the input value
        let value = input.trim();
        
        // Try to parse as number
        if (!isNaN(value) && value !== '') {
            value = parseFloat(value);
        }

        this.executionState.variables.set(variable, value);
        this.executionState.isPaused = false;
        this.executionState.waitingForInput = false;
        this.executionState.inputVariable = null;

        this.hideInputField();

        // Continue execution
        this.moveToNextStep();
        this.executeStep();
    }

    // Move to Next Step
    moveToNextStep() {
        const currentStep = this.algorithm.steps[this.executionState.currentStepIndex];
        
        // Check if we're in an if block with sub-steps
        if (currentStep.command.type === 'if' && currentStep.subSteps.length > 0) {
            if (this.executionState.currentSubStepIndex < currentStep.subSteps.length) {
                // Execute next sub-step
                const subStep = currentStep.subSteps[this.executionState.currentSubStepIndex];
                try {
                    const subCommand = this.parseCommand(subStep.command, currentStep.step);
                    const result = this.executeCommand(subCommand);
                    this.updateTraceTable(currentStep, result);
                    if (result.output) {
                        this.updateConsoleOutput(result.output);
                    }
                    this.executionState.currentSubStepIndex++;
                    this.updateCurrentLine(this.executionState.currentStepIndex, this.executionState.currentSubStepIndex);
                } catch (error) {
                    this.showError(error.message);
                }
                return;
            } else {
                // Finished sub-steps, move to next step
                this.executionState.currentSubStepIndex = 0;
                this.executionState.currentStepIndex++;
            }
        } else {
            // Move to next step
            this.executionState.currentStepIndex++;
        }

        this.currentStep++;
    }

    // Execution Complete
    executionComplete() {
        this.stopAutoPlay();
        this.updateCurrentLine(-1); // Remove highlighting
        document.getElementById('currentStepDisplay').textContent = 'Execution Complete';
    }

    // Playback Controls
    restartExecution() {
        this.stopAutoPlay();
        this.initializeExecution();
        this.displayAlgorithm();
        this.initializeTraceTable();
        document.getElementById('consoleOutput').innerHTML = '<div class="console-line">Output will appear here...</div>';
        this.executeStep();
    }

    previousStep() {
        // Implementation for step backward
        // This would require storing execution history
        console.log('Previous step - not implemented yet');
    }

    nextStep() {
        if (this.executionState.isPaused) {
            return; // Waiting for input
        }
        
        this.stopAutoPlay();
        this.executeStep();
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
        
        const speed = 11 - document.getElementById('speedSlider').value;
        
        this.playInterval = setInterval(() => {
            if (this.executionState.currentStepIndex < this.algorithm.steps.length && !this.executionState.isPaused) {
                this.nextStep();
            } else {
                this.stopAutoPlay();
            }
        }, speed * 500);
    }

    stopAutoPlay() {
        this.isPlaying = false;
        document.getElementById('playBtn').textContent = '▶️ Auto Play';
        
        if (this.playInterval) {
            clearInterval(this.playInterval);
            this.playInterval = null;
        }
    }

    // Clear Output
    clearOutput() {
        document.getElementById('consoleOutput').innerHTML = '<div class="console-line">Output will appear here...</div>';
    }

    // Error Handling
    showError(message) {
        document.getElementById('errorMessage').textContent = message;
        document.getElementById('errorContainer').classList.remove('hidden');
    }

    hideError() {
        document.getElementById('errorContainer').classList.add('hidden');
    }

    // Learning Management
    selectLearningTopic(topic) {
        // Update active state
        document.querySelectorAll('.command-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-command="${topic}"]`).classList.add('active');

        // Update content based on topic
        const contentArea = document.getElementById('learningContentArea');
        const topicContent = this.getLearningTopicContent(topic);
        
        contentArea.innerHTML = topicContent;
    }

    getLearningTopicContent(topic) {
        const topics = {
            basics: `
                <h3>Basic Structure</h3>
                <div class="learning-content-text">
                    <h4>Algorithm Syntax</h4>
                    <p>Algorithms must follow strict structure rules:</p>
                    
                    <div class="code-example">
                        <pre><code>step-1: start
step-2: [your algorithm commands]
step-99: stop</code></pre>
                    </div>

                    <h4>Required Elements</h4>
                    <ul>
                        <li><strong>start</strong> - Must be the first command (step-1)</li>
                        <li><strong>stop</strong> - Must be the last command</li>
                        <li><strong>Sequential steps</strong> - Steps must be numbered sequentially</li>
                        <li><strong>No blank lines</strong> - Every line must contain a valid command</li>
                    </ul>

                    <h4>Step Numbering Rules</h4>
                    <ul>
                        <li>Use format: <code>step-N:</code> where N is 1-99</li>
                        <li>Steps must be sequential (no gaps)</li>
                        <li>Maximum 99 steps per algorithm</li>
                    </ul>
                </div>
            `,
            variables: `
                <h3>Variables</h3>
                <div class="learning-content-text">
                    <h4>Variable Rules</h4>
                    <ul>
                        <li>Variable names must be <strong>PascalCase</strong> (start with uppercase letter)</li>
                        <li>Maximum <strong>42 characters</strong> per variable name</li>
                        <li>Maximum <strong>6 variables</strong> per algorithm</li>
                        <li>Supports integers and strings</li>
                    </ul>

                    <h4>Variable Assignment</h4>
                    <div class="code-example">
                        <pre><code>step-2: Number = 10
step-3: Name = "Alice"
step-4: Result = Number + 5</code></pre>
                    </div>

                    <h4>Valid Variable Names</h4>
                    <div class="code-example">
                        <pre><code>✅ MyVariable
✅ Number
✅ UserName
✅ Count123

❌ myVariable (starts with lowercase)
❌ variable-name (contains hyphen)
❌ 123Number (starts with number)</code></pre>
                    </div>
                </div>
            `,
            input: `
                <h3>Input/Output</h3>
                <div class="learning-content-text">
                    <h4>Input Command</h4>
                    <p>The <code>read</code> command pauses execution and waits for user input:</p>
                    
                    <div class="code-example">
                        <pre><code>step-2: read Number
step-3: read Name</code></pre>
                    </div>

                    <h4>Output Command</h4>
                    <p>The <code>print</code> command displays output to the console:</p>
                    
                    <div class="code-example">
                        <pre><code>step-4: print "Hello World"
step-5: print Number
step-6: print "Result: " + Number</code></pre>
                    </div>

                    <h4>String Literals</h4>
                    <ul>
                        <li>Use double quotes for string literals</li>
                        <li>Support escape sequences: <code>\\n</code> (newline), <code>\\"</code> (quote)</li>
                        <li>String concatenation with <code>+</code> operator</li>
                    </ul>
                </div>
            `,
            control: `
                <h3>Control Flow</h3>
                <div class="learning-content-text">
                    <h4>If Statements</h4>
                    <p>Conditional logic with indented blocks:</p>
                    
                    <div class="code-example">
                        <pre><code>step-5: if (Number > 0):
          print "Positive"
step-6: if (Number == 0):
          print "Zero"</code></pre>
                    </div>

                    <h4>Indentation Rules</h4>
                    <ul>
                        <li>Step 1-9: <strong>10 spaces</strong> indentation</li>
                        <li>Step 10-99: <strong>11 spaces</strong> indentation</li>
                        <li>Only single-level nesting allowed</li>
                        <li>No tabs allowed - use spaces only</li>
                    </ul>

                    <h4>Goto Statement</h4>
                    <p>Unconditional jump to a specific step:</p>
                    
                    <div class="code-example">
                        <pre><code>step-7: goto step-2
step-8: print "This will be skipped"</code></pre>
                    </div>

                    <h4>Comparison Operators</h4>
                    <ul>
                        <li><code>==</code> - Equal to</li>
                        <li><code>!=</code> - Not equal to</li>
                        <li><code>&lt;</code> - Less than</li>
                        <li><code>&lt;=</code> - Less than or equal to</li>
                        <li><code>&gt;</code> - Greater than</li>
                        <li><code>&gt;=</code> - Greater than or equal to</li>
                    </ul>
                </div>
            `,
            examples: `
                <h3>Example Algorithms</h3>
                <div class="learning-content-text">
                    <h4>Example 1: Simple Addition</h4>
                    <div class="code-example">
                        <pre><code>step-1: start
step-2: read Number1
step-3: read Number2
step-4: Sum = Number1 + Number2
step-5: print "Sum: " + Sum
step-6: stop</code></pre>
                    </div>

                    <h4>Example 2: Number Sign Check</h4>
                    <div class="code-example">
                        <pre><code>step-1: start
step-2: read Number
step-3: if (Number > 0):
          print "Positive"
step-4: if (Number < 0):
          print "Negative"
step-5: if (Number == 0):
          print "Zero"
step-6: stop</code></pre>
                    </div>

                    <h4>Example 3: Simple Counter</h4>
                    <div class="code-example">
                        <pre><code>step-1: start
step-2: Count = 0
step-3: if (Count < 5):
          print Count
          Count = Count + 1
          goto step-3
step-4: print "Done"
step-5: stop</code></pre>
                    </div>
                </div>
            `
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
        const description = challengeElement.querySelector('p').textContent;

        // Update practice area
        const practiceArea = document.getElementById('practiceArea');
        practiceArea.innerHTML = `
            <h3>${title}</h3>
            <div class="challenge-info">
                <p>${description}</p>
                <button class="btn btn-primary" onclick="tracer.startChallenge('${title}')">Start Challenge</button>
            </div>
            <div class="challenge-instructions">
                <h4>Instructions:</h4>
                <div id="challengeInstructions">
                    <!-- Instructions will be loaded here -->
                </div>
            </div>
        `;

        // Load challenge instructions
        this.loadChallengeInstructions(title);
    }

    loadChallengeInstructions(title) {
        const instructions = {
            'Simple Addition': `
                <p>Create an algorithm that reads two numbers and prints their sum.</p>
                <h5>Requirements:</h5>
                <ul>
                    <li>Read two numbers from user input</li>
                    <li>Calculate the sum</li>
                    <li>Print the result</li>
                </ul>
                <h5>Hint:</h5>
                <p>Use the <code>read</code> command to get input and <code>+</code> operator for addition.</p>
            `,
            'Number Sign': `
                <p>Create an algorithm that determines if a number is positive, negative, or zero.</p>
                <h5>Requirements:</h5>
                <ul>
                    <li>Read one number from user input</li>
                    <li>Check if the number is positive, negative, or zero</li>
                    <li>Print the appropriate message</li>
                </ul>
                <h5>Hint:</h5>
                <p>Use <code>if</code> statements with comparison operators (<code>&gt;</code>, <code>&lt;</code>, <code>==</code>).</p>
            `,
            'Factorial Calculator': `
                <p>Create an algorithm that calculates the factorial of a number using a loop.</p>
                <h5>Requirements:</h5>
                <ul>
                    <li>Read a positive integer from user input</li>
                    <li>Calculate factorial using multiplication</li>
                    <li>Print the result</li>
                </ul>
                <h5>Hint:</h5>
                <p>Use a counter variable and <code>goto</code> to create a loop. Factorial of n = n × (n-1) × ... × 1.</p>
            `,
            'Prime Number Check': `
                <p>Create an algorithm that determines if a number is prime.</p>
                <h5>Requirements:</h5>
                <ul>
                    <li>Read a positive integer from user input</li>
                    <li>Check if it's divisible by any number other than 1 and itself</li>
                    <li>Print "Prime" or "Not Prime"</li>
                </ul>
                <h5>Hint:</h5>
                <p>Use modulo operator (<code>%</code>) to check divisibility. A number is prime if it's not divisible by 2, 3, 4, ..., n-1.</p>
            `,
            'Sorting Algorithm': `
                <p>Implement bubble sort to sort numbers in ascending order.</p>
                <h5>Requirements:</h5>
                <ul>
                    <li>Read multiple numbers (you can use fixed array for simplicity)</li>
                    <li>Implement bubble sort algorithm</li>
                    <li>Print sorted numbers</li>
                </ul>
                <h5>Hint:</h5>
                <p>Bubble sort compares adjacent elements and swaps them if they're in wrong order. Repeat until no swaps needed.</p>
            `
        };

        const instructionsDiv = document.getElementById('challengeInstructions');
        if (instructionsDiv && instructions[title]) {
            instructionsDiv.innerHTML = instructions[title];
        }
    }

    startChallenge(title) {
        // Switch to tracer section with challenge template
        this.showSection('tracer');
        
        // Load challenge template
        const templates = {
            'Simple Addition': `step-1: start
step-2: read Number1
step-3: read Number2
step-4: Sum = Number1 + Number2
step-5: print "Sum: " + Sum
step-6: stop`,
            'Number Sign': `step-1: start
step-2: read Number
step-3: if (Number > 0):
          print "Positive"
step-4: if (Number < 0):
          print "Negative"
step-5: if (Number == 0):
          print "Zero"
step-6: stop`,
            'Factorial Calculator': `step-1: start
step-2: read Number
step-3: Factorial = 1
step-4: Count = Number
step-5: if (Count > 0):
          Factorial = Factorial * Count
          Count = Count - 1
          goto step-5
step-6: print "Factorial: " + Factorial
step-7: stop`,
            'Prime Number Check': `step-1: start
step-2: read Number
step-3: if (Number <= 1):
          print "Not Prime"
          goto step-8
step-4: Count = 2
step-5: if (Count < Number):
          if (Number % Count == 0):
            print "Not Prime"
            goto step-8
          Count = Count + 1
          goto step-5
step-6: print "Prime"
step-7: stop`,
            'Sorting Algorithm': `step-1: start
step-2: // Read numbers (simplified)
step-3: Array = [5, 2, 8, 1, 9]
step-4: print "Original: " + Array
step-5: // Bubble sort implementation
step-6: stop`
        };

        if (templates[title]) {
            document.getElementById('algorithmInput').value = templates[title];
        }
    }

    // Algorithm Management
    saveAlgorithm() {
        if (!this.currentUser) {
            alert('Please login to save algorithms');
            return;
        }

        const algorithmText = document.getElementById('algorithmInput').value.trim();
        if (!algorithmText) {
            alert('Please enter an algorithm to save');
            return;
        }

        const algorithm = {
            id: Date.now(),
            name: prompt('Enter algorithm name:') || 'Untitled Algorithm',
            code: algorithmText,
            userId: this.currentUser.id,
            createdAt: new Date().toISOString()
        };

        this.savedAlgorithms.push(algorithm);
        localStorage.setItem('savedAlgorithms', JSON.stringify(this.savedAlgorithms));
        
        alert('Algorithm saved successfully!');
    }

    showSavedAlgorithms() {
        if (this.savedAlgorithms.length === 0) {
            alert('No saved algorithms found');
            return;
        }

        const algorithmsList = this.savedAlgorithms.map(alg => 
            `<div class="saved-algorithm-item">
                <h4>${alg.name}</h4>
                <p>Created: ${new Date(alg.createdAt).toLocaleDateString()}</p>
                <button class="btn btn-primary" onclick="tracer.loadAlgorithm(${alg.id})">Load</button>
                <button class="btn btn-secondary" onclick="tracer.deleteAlgorithm(${alg.id})">Delete</button>
            </div>`
        ).join('');

        // Create modal or show in current section
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Saved Algorithms</h3>
                    <button class="btn-close" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    ${algorithmsList}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    loadAlgorithm(id) {
        const algorithm = this.savedAlgorithms.find(alg => alg.id === id);
        if (algorithm) {
            document.getElementById('algorithmInput').value = algorithm.code;
            this.showSection('tracer');
            // Close modal if open
            const modal = document.querySelector('.modal');
            if (modal) modal.remove();
        }
    }

    deleteAlgorithm(id) {
        if (confirm('Are you sure you want to delete this algorithm?')) {
            this.savedAlgorithms = this.savedAlgorithms.filter(alg => alg.id !== id);
            localStorage.setItem('savedAlgorithms', JSON.stringify(this.savedAlgorithms));
            this.showSavedAlgorithms(); // Refresh the list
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

// Add modal styles
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
    }
    
    .modal-content {
        background-color: var(--surface-color);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 2rem;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        box-shadow: var(--shadow-lg);
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 1.5rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .modal-header h3 {
        color: var(--text-color);
        margin: 0;
    }
    
    .modal-body {
        color: var(--text-color);
    }
    
    .saved-algorithm-item {
        background-color: var(--background-color);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 1rem;
        margin-bottom: 1rem;
    }
    
    .saved-algorithm-item h4 {
        color: var(--text-color);
        margin-bottom: 0.5rem;
    }
    
    .saved-algorithm-item p {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: 1rem;
    }
    
    .saved-algorithm-item button {
        margin-right: 0.5rem;
    }
`;
document.head.appendChild(modalStyles);