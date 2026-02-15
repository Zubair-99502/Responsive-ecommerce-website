import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://cegxahiqrlxryzkgglgo.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImI4OWRiOGZjLTAyYmQtNDUyYi04MDQwLWU0ZTg4MjZlMWE5OSJ9.eyJwcm9qZWN0SWQiOiJjZWd4YWhpcXJseHJ5emtnZ2xnbyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzY5OTM2MTg0LCJleHAiOjIwODUyOTYxODQsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.1EgJ8S8NUi6OSV0gNgspZErBlcf9sX8AQos8rVBkeZ8';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };