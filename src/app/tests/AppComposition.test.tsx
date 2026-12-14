import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../../App';

describe('TechQuest App composition and persistence', () => {
  it('supports starting a session, seeing wrong-guess feedback, replaying in Lab, and viewing device progress', async () => {
    render(<App />);

    // Wait for IndexedDB load to finish on Home
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /^start$/i })).toBeInTheDocument();
    });

    // Open "Where do Java objects live in memory?" from the PathList
    fireEvent.click(
      screen.getByRole('button', { name: /where do java objects live in memory/i })
    );

    // Predict stage (S2)
    expect(screen.getByText(/predict · 2 of 5/i)).toBeInTheDocument();

    // Pick wrong guess
    fireEvent.click(
      screen.getByRole('radio', { name: /a keeps its own copy/i })
    );
    fireEvent.click(screen.getByRole('button', { name: /check my guess/i }));

    // Answer feedback (S2b)
    expect(screen.getByRole('alert')).toHaveTextContent('Not quite.');
    expect(screen.getByText('Your guess')).toBeInTheDocument();
    expect(screen.getByText('Correct')).toBeInTheDocument();

    // Jump straight into Lab via "Replay it in the Lab"
    fireEvent.click(screen.getByRole('button', { name: /replay it in the lab/i }));
    expect(
      screen.getByRole('heading', { name: /object references & aliasing/i })
    ).toBeInTheDocument();

    // Step through simulator to final step so it saves explored status
    fireEvent.click(screen.getByRole('button', { name: /next step/i }));
    fireEvent.click(screen.getByRole('button', { name: /next step/i }));
    fireEvent.click(screen.getByRole('button', { name: /next step/i }));
    expect(screen.getByText('4 / 4')).toBeInTheDocument();

    // Navigate to Progress screen
    const progressButtons = screen.getAllByRole('button', { name: /^progress$/i });
    fireEvent.click(progressButtons[0]);

    expect(screen.getByText('SAVED ON THIS DEVICE')).toBeInTheDocument();
    expect(screen.getByText(/interactions saved on this device/i)).toBeInTheDocument();
    // Switch to Sample data and verify explicit sample label
    fireEvent.click(screen.getByRole('button', { name: /sample data/i }));
    expect(screen.getByText(/sample baseline preview/i)).toBeInTheDocument();
  });
});
