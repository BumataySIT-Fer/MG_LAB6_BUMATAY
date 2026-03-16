import { useState, useRef, FormEvent, ChangeEvent } from "react";
import { Form, Button, Row, Col, Container, Card } from "react-bootstrap";

interface FeedbackData {
  name: string;
  studID: string;
  bookTitle: string;
  author: string;
  reason: string;
}

function App() {
  // Controlled Form State
  const [name, setName] = useState<string>("");
  const [studID, setStudID] = useState<string>("");
  const [bookTitle, setBookTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [reason, setReason] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<FeedbackData | null>(null);
  
  // Validation State
  const [validatedControlled, setValidatedControlled] = useState(false);
  const [validatedUncontrolled, setValidatedUncontrolled] = useState(false);

  // Uncontrolled Form Refs
  const nameRef = useRef<HTMLInputElement>(null);
  const studIDRef = useRef<HTMLInputElement>(null);
  const bookTitleRef = useRef<HTMLInputElement>(null);
  const authorRef = useRef<HTMLTextAreaElement>(null);
  const reasonRef = useRef<HTMLInputElement>(null);

  // Controlled Submit
  const handleControlledSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    e.preventDefault();

    if (form.checkValidity() === false) {
      e.stopPropagation();
    } else {
      const data: FeedbackData = { name, studID, bookTitle, author, reason };
      setSubmittedData(data);
      // Reset
      setName(""); setStudID(""); setBookTitle(""); setAuthor(""); setReason("");
      setValidatedControlled(false);
      return;
    }
    setValidatedControlled(true);
  };

  // Uncontrolled Submit
  const handleUncontrolledSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    e.preventDefault();

    if (form.checkValidity() === false) {
      e.stopPropagation();
    } else if (nameRef.current && studIDRef.current && bookTitleRef.current && authorRef.current && reasonRef.current) {
      const data: FeedbackData = {
        name: nameRef.current.value,
        studID: studIDRef.current.value,
        bookTitle: bookTitleRef.current.value,
        author: authorRef.current.value,
        reason: reasonRef.current.value
      };
      console.log("Uncontrolled Form Data:", data);
      alert("Check the console for submitted data.");
      setValidatedUncontrolled(false);
      return;
    }
    setValidatedUncontrolled(true);
  };

  return (
    <Container className="py-5">
      <h1 className="mb-4 text-center">Book Request Form</h1>

      {/* Controlled Form */}
      <Card className="p-4 mb-5 shadow-sm">
        <Card.Title as="h2">Controlled Form</Card.Title>
        <Form noValidate validated={validatedControlled} onSubmit={handleControlledSubmit}>
          <Row className="mb-3">
            <Form.Group as={Col} md="6" controlId="ctrlName">
              <Form.Label>Name</Form.Label>
              <Form.Control required type="text" value={name} onChange={(e) => setName(e.target.value)} />
              <Form.Control.Feedback type="invalid">Please enter a name.</Form.Control.Feedback>
            </Form.Group>
            <Form.Group as={Col} md="6" controlId="ctrlID">
              <Form.Label>Student ID</Form.Label>
              <Form.Control required type="text" value={studID} onChange={(e) => setStudID(e.target.value)} />
            </Form.Group>
          </Row>

          <Row className="mb-3">
            <Form.Group as={Col} md="6" controlId="ctrlBook">
              <Form.Label>Book Title</Form.Label>
              <Form.Control required as="textarea" rows={1} value={bookTitle} onChange={(e) => setBookTitle(e.target.value)} />
            </Form.Group>
            <Form.Group as={Col} md="6" controlId="ctrlAuthor">
              <Form.Label>Author</Form.Label>
              <Form.Control required as="textarea" rows={1} value={author} onChange={(e) => setAuthor(e.target.value)} />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="ctrlReason">
            <Form.Label>Reason for Request</Form.Label>
            <Form.Control required as="textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
          </Form.Group>

          <Button type="submit">Submit Controlled Form</Button>
        </Form>

        {submittedData && (
          <Card className="mt-4 bg-light">
            <Card.Body>
              <Card.Title as="h3">Submitted Feedback</Card.Title>
              <p><strong>Name:</strong> {submittedData.name}</p>
              <p><strong>ID:</strong> {submittedData.studID}</p>
              <p><strong>Book Title:</strong> {submittedData.bookTitle}</p>
              <p><strong>Author:</strong> {submittedData.author}</p>
              <p><strong>Reason:</strong> {submittedData.reason}</p>
            </Card.Body>
          </Card>
        )}
      </Card>

      <hr />

      {/* Uncontrolled Form */}
      <Card className="p-4 mt-5 shadow-sm">
        <Card.Title as="h2">Uncontrolled Form</Card.Title>
        <Form noValidate validated={validatedUncontrolled} onSubmit={handleUncontrolledSubmit}>
          <Row className="mb-3">
            <Form.Group as={Col} md="6" controlId="uncName">
              <Form.Label>Name</Form.Label>
              <Form.Control required type="text" ref={nameRef} />
            </Form.Group>
            <Form.Group as={Col} md="6" controlId="uncID">
              <Form.Label>Student ID</Form.Label>
              <Form.Control required type="text" ref={studIDRef} />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3" controlId="uncBook">
            <Form.Label>Book Title</Form.Label>
            <Form.Control required type="text" ref={bookTitleRef} />
          </Form.Group>

          <Form.Group className="mb-3" controlId="uncAuthor">
            <Form.Label>Author</Form.Label>
            <Form.Control required as="textarea" ref={authorRef} />
          </Form.Group>

          <Form.Group className="mb-3" controlId="uncReason">
            <Form.Label>Reason for Request</Form.Label>
            <Form.Control required type="text" ref={reasonRef} />
          </Form.Group>

          <Button variant="secondary" type="submit">Submit Uncontrolled Form</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default App;
