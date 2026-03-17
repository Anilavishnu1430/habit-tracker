import React from 'react'
import { Box, TextField, Button, Typography, Paper, IconButton, Stack, Card, CardContent, LinearProgress } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useState } from 'react';
import { addHabitAPI, deleteHabitAPI, getHabitAPI } from '../services/allAPIs';
import { useEffect } from 'react';
import { FormControl, FormLabel, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import Slider from '@mui/material/Slider';
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import Edit from '../components/Edit';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';


function HabitTracker() {

  const [habit, setHabit] = useState({
    habitName: "",
    category: "",
    status: "",
    frequency: "",
    startDate: "",
    goal: "",
    notes: "",
    progress: 0
  })
  console.log(habit);

  const [habits, setHabits] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [updatedData,setUpdatedData] = useState({})
  
  const AddHabit = async () => {
    try {
      const response = await addHabitAPI(habit);
      setHabits(response.data);
      fetchHabits();
      if(response.status===201){
          Swal.fire({
            title: 'Good Job!',
            icon: 'success',
            text:'Data successfully added'
          })
        }
        else{
          Swal.fire({
            title: 'Bad Luck!',
            icon: 'error',
            text:'somthing not corect'
          })
        }
      //clear input fields
      setHabit({habitName: "",category: "",status: "",frequency: "",startDate: "",goal: "",notes: "",progress: 0});

    }
    catch (err) {
      console.log(err);
    }
  }


  const fetchHabits = async () => {
    try {
      const response = await getHabitAPI();
      setHabits(response.data);
      
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    fetchHabits();
  }, []);

  console.log(habits);
  
  const handleDownload = async () => {
    try {
      //to get the div content as pdf
      console.log(document.getElementById("result"));
      //to create canvas from the div
      //html2canvas library to take  a "screenshot" of a specific HTML element and convert it into a canvas element.
      const canvas = await html2canvas(document.getElementById("result"), { scale: 3 })
      console.log(canvas);//it returns promise
      //convert canvas to image using toDataURL
      const imgData = canvas.toDataURL('image/png');
      console.log(imgData);
      //PDF generation using jsPDF
      const pdf = new jsPDF('p', 'mm', 'a4');
      //define width and height
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      //add image to pdf
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      //save the pdf
      pdf.save('habit.pdf')
      //get current date and time
      const timezone = new Date()
      console.log(timezone);
      //formated date and time
      const formatedDate = `${timezone.toLocaleDateString()} ,  ${timezone.toLocaleTimeString()}`
      console.log(formatedDate);
    }
    catch (err) {
      console.log(err);
    }
  }

 
  
  const handleDelete=async(id)=>{
    console.log(id);
    
    try{
      const response = await deleteHabitAPI(id)
      console.log(response);
      fetchHabits();
    }
    catch(err){
      console.log(err);
    }
  }

  const onUpdateData=(data)=>{
      setUpdatedData(data)
      fetchHabits()
  }
  console.log(updatedData);
  
  
  const filteredHabits = habits?.filter?.(h =>
  h.habitName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
  h.category?.toLowerCase().includes(searchTerm.toLowerCase())
) || []


  return (
    <div>
      

      <Box sx={{
        backgroundImage: "url('https://images.rawpixel.com/image_social_landscape/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcm00MjItMDYzLWt6cGhnMjNrLmpwZw.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        px: 24,
        py: 5,
      }}
      >
         <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        pb:6
      }}
    >
      <Typography variant="h4" sx={{ color: "#7D4427", fontWeight: 800, fontFamily: '"Dancing Script", cursive',textAlign: "center",flexGrow: 1}}>
        Track Your Progress, Build Your Future
      </Typography>
      <Link to="/login">
      <Button variant="contained"  sx={{ fontWeight: 600, backgroundColor:"#7D4427" }} >
        LOGOUT
      </Button>
      </Link>
    </Box>

  
        <Paper sx={{ p: 3, mb: 3, backgroundColor: "#dccdbe"  }}>
          <Stack spacing={2}>
            <TextField onChange={(e) => setHabit({ ...habit, habitName: e.target.value })} value={habit.habitName} label="Habit Name" variant="outlined" />
            <TextField onChange={(e) => setHabit({ ...habit, category: e.target.value })} value={habit.category} label="Category" variant="outlined" />
            <TextField onChange={(e) => setHabit({ ...habit, status: e.target.value })} value={habit.status} label="Status" variant="outlined" />

            <FormControl component="fieldset">
              <FormLabel component="legend" sx={{"&.Mui-focused": {color: "#925737",},}}>Frequency</FormLabel>
              <RadioGroup row value={habit.frequency} onChange={(e) => setHabit({ ...habit, frequency: e.target.value })} >
                <FormControlLabel value="Daily" control={<Radio sx={{ color: "#925737", "&.Mui-checked": { color: "#7D4427" },}}/>} label="Daily" />
                <FormControlLabel value="Weekly" control={<Radio sx={{ color: "#925737", "&.Mui-checked": { color: "#7D4427" }, }}/>} label="Weekly" />
                <FormControlLabel value="Monthly" control={<Radio sx={{ color: "#925737", "&.Mui-checked": { color: "#7D4427" }, }}/>} label="Monthly" />
              </RadioGroup>
            </FormControl>

            <TextField type="date" label="Start Date" InputLabelProps={{ shrink: true }} value={habit.startDate || ""} onChange={(e) => setHabit({ ...habit, startDate: e.target.value })} />
            <TextField label="Target Goal" value={habit.goal || ""} onChange={(e) => setHabit({ ...habit, goal: e.target.value })} />

            <TextField label="Notes" multiline rows={2} value={habit.notes || ""} onChange={(e) => setHabit({ ...habit, notes: e.target.value })} />

            <FormControl fullWidth>
              <FormLabel>Progress</FormLabel>
              <Slider value={habit.progress} onChange={(e, newValue) => setHabit({ ...habit, progress: newValue })} step={10} marks min={0} max={100} valueLabelDisplay="auto" />
            </FormControl>


            <Button onClick={AddHabit} variant="contained" sx={{ backgroundColor: "#7D4427", color: "#fff","&:hover": { backgroundColor: "#b87d6b" } }} >
              Add Habit
            </Button>
          </Stack>
        </Paper>

      <TextField
    label="Search habits"
    variant="outlined"
    margin="normal"
    fullWidth
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    sx={{border: "2px solid #7D4427", borderRadius: 2, mt:5, mb:5}}
  />

        <Paper id="result" sx={{ p: 3, backgroundColor: "#dccdbe" }}>
        
          <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        pb:6
      }}
    >
      <Typography variant="h4" sx={{ color: "#7D4427", fontWeight: 800, fontFamily: '"Dancing Script", cursive',textAlign: "center",flexGrow: 1}}>
        Track, Edit, and Improve
      </Typography>
      <Button
          variant="outlined" onClick={handleDownload}
          sx={{ mt: 3, borderColor: "#7D4427", color: "white",backgroundColor: "#7D4427","&:hover": { backgroundColor: "#b87d6b" }, }}>
          Download Report
        </Button>
    </Box>

          {
            filteredHabits.length > 0 ? 
            filteredHabits.map((h) => (
              <Card key={h.id} sx={{ mb: 2, p: 1,backgroundColor: "#ebe9ea", border: "1px solid #B08F78" }}>
                <CardContent sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Box>

                    <Typography variant="h4" sx={{ color: "#925737" }}>{ h.habitName }</Typography>

                    <Typography variant="body1" sx={{ color: "#925737", fontWeight: "600"}}>
                      {h.category} — {h.status}
                    </Typography>

                    <Typography variant="body1" sx={{ color: "#925737" }}>Frequency: {h.frequency}</Typography>

                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body1" sx={{ color: "#925737" }}>Progress: {h.progress}%</Typography>
                        <LinearProgress variant="determinate" value={h.progress} sx={{ height: 6, borderRadius: 3, mt:2,mb:2 }} />
                      </Box>
                    
                      <Typography variant="body1" sx={{ color: "#925737", mr:2 }}>
                        Start: {h.startDate}
                      </Typography>
                    
                      <Typography variant="body1" sx={{ color: "#925737" }}>
                        Goal: {h.goal}
                      </Typography>
                    
                      <Typography variant="body1" sx={{ color: "#925737" }}>
                        Notes: {h.notes}
                      </Typography>

                  </Box>

                  <Box>
                   <Edit habitId={h.id} onUpdate={onUpdateData}/>
                    <IconButton onClick={() => handleDelete(h.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            ))
            :""
          }
        </Paper>

      </Box>


    </div>
  )
}

export default HabitTracker
