import React, { useState, useEffect } from 'react';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup, Button, Grid, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { green, red } from '@mui/material/colors';
import API from '../API';
import { useParams } from 'react-router-dom';

const Item = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
    padding: theme.spacing(2),
}));

function ConfirmationDialog({ open, handleClose, handleConfirm }) {
    return (
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle>{"Submit"}</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Stai per inviare le tue risposte. Vuoi procedere?
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Annulla</Button>
                <Button onClick={handleConfirm}>Invia</Button>
            </DialogActions>
        </Dialog>
    );
}

function PassedOrNot({ correctCount, quiz, id }) {

    const [passed, setPassed] = useState(quiz.passed);
    const [increased, setIncreased] = useState(false);

    useEffect(() => {
        if (correctCount >= 6 && !passed && !increased) {
            const init = async () => {
                try {
                    const passedToLoad = await API.setQuizPassed(id);
                    const increasedToLoad = await API.increaseUserLevel();
                    setPassed(passedToLoad);
                    setIncreased(increasedToLoad);
                }
                catch (err) {
                    console.log(err);
                }
            };
            init();
        }
    }, []);

    if (correctCount >= 6) {
        return (
            <Typography variant="h5" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                {`${correctCount} / 10`}
                <br />
                Passed
            </Typography>
        );
    } else {
        return (
            <Typography variant="h5" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                {`${correctCount} / 10`}
                <br />
                Not Passed
            </Typography>);
    }
}

export default function QuizChestPage({ questions, answers }) {

    const correctAnswers = {};
    const initialSelectedAnswers = {};
    const [selectedAnswers, setSelectedAnswers] = useState(initialSelectedAnswers);
    const [submitted, setSubmitted] = useState(false);
    const [open, setOpen] = useState(false);
    const [correctCount, setCorrectCount] = useState(0);
    const { id } = useParams();
    const [quiz, setQuiz] = useState([]);

    questions.forEach(question => {
        const correctAnswer = answers.find(answer => answer.idquestion === question.idquestion && answer.correct === 1);
        if (correctAnswer) {
            correctAnswers[question.idquestion] = correctAnswer.idanswer;
        }
    });

    questions.forEach(question => {
        initialSelectedAnswers[question.idquestion] = null;
    });

    useEffect(() => {
        const init = async () => {
            try {
                const quizToLoad = await API.getQuizInfo(id);
                setQuiz(quizToLoad);
            }
            catch (err) {
                console.log(err);
            }
        };
        init();
    }, []);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChange = (event) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        handleClickOpen();
    };

    const handleConfirm = () => {

        let correctCount = 0;
        for (let question in selectedAnswers) {
            if (selectedAnswers[question] == correctAnswers[question]) {
                correctCount++;
            }
        }

        setCorrectCount(correctCount);
        setSubmitted(true);
        handleClose();
    };

    return (
        <Item sx={{ overflowY: "scroll", maxHeight: '95vh', width: '100%' }}>
            <Item sx={{ pointerEvents: submitted ? 'none' : 'auto' }}>
                <form onSubmit={handleSubmit}>
                    {questions.map((question) => (
                        <FormControl key={question.idquestion} component="fieldset">
                            <FormLabel component="legend" >
                                <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                                    {question.question}
                                </Typography>
                            </FormLabel>
                            <RadioGroup name={String(question.idquestion)} onChange={handleChange} value={selectedAnswers[question.idquestion] || ''}>
                                <Grid container spacing={1} alignItems="center">
                                    {answers.filter(answer => answer.idquestion === question.idquestion).map((answer) => (
                                        <Grid item xs={6} key={answer.idanswer} sx={{ marginTop: 2, marginBottom: 2 }}>
                                            <FormControlLabel value={String(answer.idanswer)}
                                                control={<Radio />}
                                                label={answer.answer}
                                                style={{
                                                    color: submitted && correctAnswers[question.idquestion] === answer.idanswer ? green[500] :
                                                        submitted && selectedAnswers[question.idquestion] === String(answer.idanswer) && correctAnswers[question.idquestion] !== answer.idanswer ? red[500] : undefined
                                                }} />
                                        </Grid>
                                    ))}
                                </Grid>
                            </RadioGroup>
                        </FormControl>
                    ))}
                    <Grid container justifyContent="center" sx={{ marginTop: 2, marginBottom: 2 }}>
                        {submitted
                            ? <PassedOrNot correctCount={correctCount} quiz={quiz} id={id} />
                            : (<Button type="submit" variant="contained">Invia</Button>)}
                    </Grid>
                </form>
                <ConfirmationDialog open={open} handleClose={handleClose} handleConfirm={handleConfirm} />
            </Item>
        </Item>
    );
}
