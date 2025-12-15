class WindowManager {
    constructor() {
        this.windows = new Map();
        this.zIndex = 1000;
        this.init();
    }

    init() {
        // Initialize existing panels as windows
        this.makeDraggable('componentPanel', 'Components');
        this.makeDraggable('propertiesPanel', 'Properties');
    }

    makeDraggable(elementId, title) {
        const element = document.getElementById(elementId);
        if (!element) {
            console.warn(`Cannot make ${elementId} draggable - element not found`);
            return;
        }

        // Store reference
        this.windows.set(elementId, element);

        // Add window class
        element.classList.add('floating-window');

        // Use existing header or create new one
        let header = element.querySelector('.panel-header, .window-header');
        if (!header) {
            header = document.createElement('div');
            header.className = 'window-header panel-header';
            header.innerHTML = `<span class="window-title">${title}</span>`;
            element.insertBefore(header, element.firstChild);
        }

        // Make header cursor indicate it's draggable
        header.style.cursor = 'move';
        header.title = 'Drag to move';

        // Drag functionality
        let isDragging = false;
        let currentX = 0;
        let currentY = 0;
        let initialX = 0;
        let initialY = 0;

        const self = this;

        function dragStart(e) {
            // Only start drag if clicking directly on header
            if (e.target !== header && !e.target.classList.contains('window-title')) {
                return;
            }

            isDragging = true;
            self.bringToFront(element);

            const rect = element.getBoundingClientRect();
            initialX = e.clientX - rect.left;
            initialY = e.clientY - rect.top;

            header.style.cursor = 'grabbing';
            e.preventDefault();
        }

        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;

                // Keep panel within viewport bounds
                const maxX = window.innerWidth - element.offsetWidth;
                const maxY = window.innerHeight - element.offsetHeight;
                currentX = Math.max(0, Math.min(currentX, maxX));
                currentY = Math.max(0, Math.min(currentY, maxY));

                element.style.left = currentX + 'px';
                element.style.top = currentY + 'px';
                element.style.right = 'auto';
                element.style.bottom = 'auto';
                element.style.transform = 'none'; // Clear any transform
            }
        }

        function dragEnd(e) {
            isDragging = false;
            header.style.cursor = 'move';
        }

        header.addEventListener('mousedown', dragStart);
        document.addEventListener('mousemove', drag);
        document.addEventListener('mouseup', dragEnd);

        // Bring to front on click anywhere
        element.addEventListener('mousedown', () => this.bringToFront(element));

        // Make panel resizable
        this.makeResizable(element);

        console.log(`Made ${elementId} draggable and resizable`);
    }

    makeResizable(element) {
        // Add resize handle
        let resizeHandle = element.querySelector('.resize-handle');
        if (!resizeHandle) {
            resizeHandle = document.createElement('div');
            resizeHandle.className = 'resize-handle';
            resizeHandle.style.cssText = `
                position: absolute;
                right: 0;
                bottom: 0;
                width: 20px;
                height: 20px;
                cursor: se-resize;
                background: linear-gradient(135deg, transparent 0%, transparent 50%, #666 50%);
                opacity: 0.5;
                z-index: 1000;
            `;
            element.appendChild(resizeHandle);
        }

        let isResizing = false;
        let startX, startY, startWidth, startHeight;

        resizeHandle.addEventListener('mousedown', (e) => {
            isResizing = true;
            startX = e.clientX;
            startY = e.clientY;
            startWidth = parseInt(window.getComputedStyle(element).width, 10);
            startHeight = parseInt(window.getComputedStyle(element).height, 10);
            e.preventDefault();
            e.stopPropagation();
        });

        document.addEventListener('mousemove', (e) => {
            if (isResizing) {
                const width = startWidth + (e.clientX - startX);
                const height = startHeight + (e.clientY - startY);
                
                element.style.width = Math.max(250, Math.min(width, window.innerWidth - 50)) + 'px';
                element.style.height = Math.max(200, Math.min(height, window.innerHeight - 50)) + 'px';
                element.style.maxWidth = 'none';
                element.style.maxHeight = 'none';
            }
        });

        document.addEventListener('mouseup', () => {
            isResizing = false;
        });
    }

    bringToFront(element) {
        this.zIndex++;
        element.style.zIndex = this.zIndex;
    }
}

// Initialize
window.windowManager = new WindowManager();
