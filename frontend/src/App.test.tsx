/**
 * Bug Condition Exploration Test - Login Button Navigation
 * 
 * **Validates: Requirements 2.1, 2.2**
 * 
 * CRITICAL: This test MUST FAIL on unfixed code - failure confirms the bug exists
 * 
 * Property 1: Fault Condition - Login Button Navigation
 * For any mouse click event where the target is either the desktop "Log in" button 
 * (className 'btn-login') or the mobile "Log in" button (className 'mobile-login'), 
 * the Navbar component SHALL trigger navigation to the `/login` route.
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import * as fc from 'fast-check';
import App from './App';

// Helper to render App with Router
const renderApp = () => {
  return render(
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
};

describe('Bug Condition Exploration: Login Button Navigation', () => {
  
  it('Property 1: Desktop login button should navigate to /login route', async () => {
    // Arrange
    const user = userEvent.setup();
    renderApp();
    
    // Find the desktop login button by its className
    const desktopLoginButton = screen.getByRole('button', { name: /log in/i });
    expect(desktopLoginButton).toHaveClass('btn-login');
    
    // Act - Click the desktop login button
    await user.click(desktopLoginButton);
    
    // Assert - URL should change to /login
    // EXPECTED TO FAIL: Button has no onClick handler on unfixed code
    expect(window.location.pathname).toBe('/login');
  });

  it('Property 1: Mobile login button should navigate to /login route', async () => {
    // Arrange
    const user = userEvent.setup();
    renderApp();
    
    // First, open the mobile menu
    const mobileMenuButton = screen.getByRole('button', { name: '' });
    await user.click(mobileMenuButton);
    
    // Find the mobile login button by its className
    const mobileLoginButtons = screen.getAllByRole('button', { name: /log in/i });
    const mobileLoginButton = mobileLoginButtons.find(btn => btn.classList.contains('mobile-login'));
    expect(mobileLoginButton).toBeDefined();
    
    // Act - Click the mobile login button
    await user.click(mobileLoginButton!);
    
    // Assert - URL should change to /login
    // EXPECTED TO FAIL: Button has no onClick handler on unfixed code
    expect(window.location.pathname).toBe('/login');
  });

  it('Property 1 (PBT): Login buttons should always navigate to /login when clicked', async () => {
    // Property-based test: Generate multiple click scenarios
    await fc.assert(
      fc.asyncProperty(
        fc.constantFrom('desktop', 'mobile'),
        async (buttonType) => {
          // Arrange
          const user = userEvent.setup();
          const { unmount } = renderApp();
          
          try {
            let loginButton: HTMLElement;
            
            if (buttonType === 'desktop') {
              // Find desktop login button
              loginButton = screen.getByRole('button', { name: /log in/i });
              expect(loginButton).toHaveClass('btn-login');
            } else {
              // Open mobile menu first
              const mobileMenuButton = screen.getByRole('button', { name: '' });
              await user.click(mobileMenuButton);
              
              // Find mobile login button
              const mobileLoginButtons = screen.getAllByRole('button', { name: /log in/i });
              loginButton = mobileLoginButtons.find(btn => btn.classList.contains('mobile-login'))!;
              expect(loginButton).toBeDefined();
            }
            
            // Act - Click the login button
            await user.click(loginButton);
            
            // Assert - Navigation should occur to /login
            // EXPECTED TO FAIL: Buttons have no onClick handlers on unfixed code
            expect(window.location.pathname).toBe('/login');
          } finally {
            unmount();
          }
        }
      ),
      { numRuns: 10 } // Run 10 times with different button types
    );
  });
});
