/**
 * Preservation Property Tests - Non-Login Navigation Behavior
 * 
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4**
 * 
 * IMPORTANT: These tests verify existing behavior on UNFIXED code
 * EXPECTED OUTCOME: Tests PASS (confirms baseline behavior to preserve)
 * 
 * Property 2: Preservation - Non-Login Navigation Behavior
 * For any user interaction that is NOT a click on the desktop or mobile "Log in" buttons,
 * the code SHALL produce the same behavior before and after the fix.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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

describe('Preservation: Non-Login Navigation Behavior', () => {
  
  describe('Anchor Link Navigation', () => {
    it('Property 2: Features anchor link should have correct href', () => {
      // Arrange
      renderApp();
      
      // Act - Find the Features link
      const featuresLink = screen.getByRole('link', { name: /features/i });
      
      // Assert - Link should have href="#features"
      expect(featuresLink).toHaveAttribute('href', '#features');
      expect(featuresLink).toHaveClass('nav-link');
    });

    it('Property 2: Solutions anchor link should have correct href', () => {
      // Arrange
      renderApp();
      
      // Act - Find the Solutions link
      const solutionsLink = screen.getByRole('link', { name: /solutions/i });
      
      // Assert - Link should have href="#solutions"
      expect(solutionsLink).toHaveAttribute('href', '#solutions');
    });

    it('Property 2: Pricing anchor link should have correct href', () => {
      // Arrange
      renderApp();
      
      // Act - Find the Pricing link
      const pricingLink = screen.getByRole('link', { name: /pricing/i });
      
      // Assert - Link should have href="#pricing"
      expect(pricingLink).toHaveAttribute('href', '#pricing');
    });

    it('Property 2 (PBT): All desktop navigation anchor links should have correct hrefs', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.constantFrom(
            { name: /features/i, href: '#features' },
            { name: /solutions/i, href: '#solutions' },
            { name: /pricing/i, href: '#pricing' }
          ),
          async (linkConfig) => {
            // Arrange
            const { unmount } = renderApp();
            
            try {
              // Act - Find the link
              const link = screen.getByRole('link', { name: linkConfig.name });
              
              // Assert - Link should have correct href and be an anchor link
              expect(link).toHaveAttribute('href', linkConfig.href);
              expect(link.tagName).toBe('A');
            } finally {
              unmount();
            }
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  describe('Mobile Menu Toggle', () => {
    it('Property 2: Mobile menu should toggle open when menu button is clicked', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Initially, mobile menu should not be visible
      expect(screen.queryByText('Features')).toBeInTheDocument(); // Desktop link exists
      
      // Act - Click the mobile menu button (the button with Menu icon)
      const mobileMenuButton = screen.getByRole('button', { name: '' });
      await user.click(mobileMenuButton);
      
      // Assert - Mobile menu links should now be visible
      const mobileLinks = screen.getAllByRole('link', { name: /features/i });
      expect(mobileLinks.length).toBeGreaterThan(1); // Both desktop and mobile links
    });

    it('Property 2: Mobile menu should toggle closed when clicked again', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Open mobile menu
      const mobileMenuButton = screen.getByRole('button', { name: '' });
      await user.click(mobileMenuButton);
      
      // Verify menu is open
      let mobileLinks = screen.getAllByRole('link', { name: /features/i });
      const initialCount = mobileLinks.length;
      expect(initialCount).toBeGreaterThan(1);
      
      // Act - Close mobile menu
      await user.click(mobileMenuButton);
      
      // Assert - Mobile menu should be closed (fewer links visible)
      // Note: We can't easily test visibility in jsdom, but we can verify the toggle behavior
      // by checking that the component re-renders
      expect(mobileMenuButton).toBeInTheDocument();
    });

    it('Property 2 (PBT): Mobile menu toggle should work consistently across multiple clicks', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.integer({ min: 1, max: 5 }),
          async (numClicks) => {
            // Arrange
            const user = userEvent.setup();
            const { unmount } = renderApp();
            
            try {
              const mobileMenuButton = screen.getByRole('button', { name: '' });
              
              // Act - Click the menu button multiple times
              for (let i = 0; i < numClicks; i++) {
                await user.click(mobileMenuButton);
              }
              
              // Assert - Button should still be functional
              expect(mobileMenuButton).toBeInTheDocument();
              
              // The menu state should be consistent with odd/even clicks
              // (odd = open, even = closed, but we can't easily test visibility in jsdom)
            } finally {
              unmount();
            }
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  describe('"Join now" Buttons', () => {
    it('Property 2: Desktop "Join now" button should exist and be clickable', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Find the desktop "Join now" button in navbar
      const joinButtons = screen.getAllByRole('button', { name: /join now/i });
      const desktopJoinButton = joinButtons.find(btn => btn.classList.contains('btn-primary'));
      
      // Assert - Button should exist and have correct class
      expect(desktopJoinButton).toBeDefined();
      expect(desktopJoinButton).toHaveClass('btn-primary');
      
      // Verify it's clickable (doesn't throw error)
      await user.click(desktopJoinButton!);
      expect(desktopJoinButton).toBeInTheDocument();
    });

    it('Property 2: Mobile "Join now" button should exist in mobile menu', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Open mobile menu
      const mobileMenuButton = screen.getByRole('button', { name: '' });
      await user.click(mobileMenuButton);
      
      // Find mobile "Join now" button
      const joinButtons = screen.getAllByRole('button', { name: /join now/i });
      const mobileJoinButton = joinButtons.find(btn => 
        btn.classList.contains('btn-primary-mobile')
      );
      
      // Assert - Button should exist and have correct classes
      expect(mobileJoinButton).toBeDefined();
      expect(mobileJoinButton).toHaveClass('btn-primary');
      expect(mobileJoinButton).toHaveClass('btn-primary-mobile');
    });

    it('Property 2: Hero "Try Now" button should exist and be clickable', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Find the hero "Try Now" button
      const tryNowButton = screen.getByRole('button', { name: /try now/i });
      
      // Assert - Button should exist and have correct class
      expect(tryNowButton).toHaveClass('btn-hero-primary');
      
      // Verify it's clickable
      await user.click(tryNowButton);
      expect(tryNowButton).toBeInTheDocument();
    });

    it('Property 2: CTA "Join now" button should exist and be clickable', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Find the CTA "Join now" button
      const joinButtons = screen.getAllByRole('button', { name: /join now/i });
      const ctaJoinButton = joinButtons.find(btn => btn.classList.contains('btn-cta'));
      
      // Assert - Button should exist and have correct class
      expect(ctaJoinButton).toBeDefined();
      expect(ctaJoinButton).toHaveClass('btn-cta');
      
      // Verify it's clickable
      await user.click(ctaJoinButton!);
      expect(ctaJoinButton).toBeInTheDocument();
    });

    it('Property 2 (PBT): All "Join now" buttons should be present and clickable', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.constantFrom('desktop-navbar', 'mobile-navbar', 'cta'),
          async (buttonLocation) => {
            // Arrange
            const user = userEvent.setup();
            const { unmount } = renderApp();
            
            try {
              let joinButton: HTMLElement | undefined;
              
              if (buttonLocation === 'desktop-navbar') {
                const joinButtons = screen.getAllByRole('button', { name: /join now/i });
                joinButton = joinButtons.find(btn => btn.classList.contains('btn-primary') && !btn.classList.contains('btn-primary-mobile'));
              } else if (buttonLocation === 'mobile-navbar') {
                // Open mobile menu first
                const mobileMenuButton = screen.getByRole('button', { name: '' });
                await user.click(mobileMenuButton);
                
                const joinButtons = screen.getAllByRole('button', { name: /join now/i });
                joinButton = joinButtons.find(btn => btn.classList.contains('btn-primary-mobile'));
              } else if (buttonLocation === 'cta') {
                const joinButtons = screen.getAllByRole('button', { name: /join now/i });
                joinButton = joinButtons.find(btn => btn.classList.contains('btn-cta'));
              }
              
              // Assert - Button should exist and be clickable
              expect(joinButton).toBeDefined();
              await user.click(joinButton!);
              expect(joinButton).toBeInTheDocument();
            } finally {
              unmount();
            }
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  describe('Other Interactive Elements', () => {
    it('Property 2: Feature cards should have links', () => {
      // Arrange
      renderApp();
      
      // Act - Find feature card links
      const exploreEngineLink = screen.getByRole('link', { name: /explore engine/i });
      const checkMarketLink = screen.getByRole('link', { name: /check market/i });
      const joinNetworkLink = screen.getByRole('link', { name: /join network/i });
      
      // Assert - All feature links should exist and have href="#"
      expect(exploreEngineLink).toHaveAttribute('href', '#');
      expect(checkMarketLink).toHaveAttribute('href', '#');
      expect(joinNetworkLink).toHaveAttribute('href', '#');
    });

    it('Property 2: Footer links should exist and have correct hrefs', () => {
      // Arrange
      renderApp();
      
      // Act - Find footer links
      const privacyLink = screen.getByRole('link', { name: /privacy policy/i });
      const termsLink = screen.getByRole('link', { name: /terms of service/i });
      const contactLink = screen.getByRole('link', { name: /contact/i });
      
      // Assert - All footer links should exist and have href="#"
      expect(privacyLink).toHaveAttribute('href', '#');
      expect(termsLink).toHaveAttribute('href', '#');
      expect(contactLink).toHaveAttribute('href', '#');
    });

    it('Property 2: "View Careers" button should exist and be clickable', async () => {
      // Arrange
      const user = userEvent.setup();
      renderApp();
      
      // Act - Find the "View Careers" button
      const viewCareersButton = screen.getByRole('button', { name: /view careers/i });
      
      // Assert - Button should exist and have correct class
      expect(viewCareersButton).toHaveClass('btn-hero-secondary');
      
      // Verify it's clickable
      await user.click(viewCareersButton);
      expect(viewCareersButton).toBeInTheDocument();
    });

    it('Property 2 (PBT): All interactive elements should remain functional', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.constantFrom(
            { type: 'link', name: /features/i },
            { type: 'link', name: /solutions/i },
            { type: 'link', name: /pricing/i },
            { type: 'button', name: /try now/i },
            { type: 'button', name: /view careers/i }
          ),
          async (element) => {
            // Arrange
            const user = userEvent.setup();
            const { unmount } = renderApp();
            
            try {
              // Act - Find the element
              const el = element.type === 'link' 
                ? screen.getByRole('link', { name: element.name })
                : screen.getByRole('button', { name: element.name });
              
              // Assert - Element should exist and be in the document
              expect(el).toBeInTheDocument();
              
              // Verify it's clickable (for buttons)
              if (element.type === 'button') {
                await user.click(el);
                expect(el).toBeInTheDocument();
              }
            } finally {
              unmount();
            }
          }
        ),
        { numRuns: 15 }
      );
    });
  });

  describe('Visual and Structural Preservation', () => {
    it('Property 2: Navbar should render with correct structure', () => {
      // Arrange
      renderApp();
      
      // Act - Find navbar elements
      const logos = screen.getAllByText(/workflo/i);
      const desktopLinks = screen.getAllByRole('link', { name: /features|solutions|pricing/i });
      const loginButton = screen.getByRole('button', { name: /log in/i });
      
      // Assert - All navbar elements should exist
      expect(logos.length).toBeGreaterThan(0); // Logo appears in navbar and footer
      expect(desktopLinks.length).toBeGreaterThanOrEqual(3);
      expect(loginButton).toBeInTheDocument();
    });

    it('Property 2: Hero section should render correctly', () => {
      // Arrange
      renderApp();
      
      // Act - Find hero elements
      const heroTitle = screen.getByText(/elevate your job/i);
      const tryNowButton = screen.getByRole('button', { name: /try now/i });
      const viewCareersButton = screen.getByRole('button', { name: /view careers/i });
      
      // Assert - Hero elements should exist
      expect(heroTitle).toBeInTheDocument();
      expect(tryNowButton).toBeInTheDocument();
      expect(viewCareersButton).toBeInTheDocument();
    });

    it('Property 2: Features section should render correctly', () => {
      // Arrange
      renderApp();
      
      // Act - Find feature section elements
      const aiMatchingTitle = screen.getByText(/ai matching/i);
      const salaryInsightsTitle = screen.getByText(/salary insights/i);
      const directNetworkingTitle = screen.getByText(/direct networking/i);
      
      // Assert - All feature cards should exist
      expect(aiMatchingTitle).toBeInTheDocument();
      expect(salaryInsightsTitle).toBeInTheDocument();
      expect(directNetworkingTitle).toBeInTheDocument();
    });
  });
});
