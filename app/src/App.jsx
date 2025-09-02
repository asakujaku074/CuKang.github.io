import React from 'react';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Rating from '@mui/material/Rating';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';


export default function App() {

const [value, setValue] = React.useState(5);
const [value2, setValue2] = React.useState(5);
const [value4, setValue4] = React.useState(5);

  return (<Box
  width="100%"
  sx={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}
>
  <AppBar
    position="static"
    elevation={0}
    sx={{ backgroundColor: "#ffffff", color: "#2c3e50" }}
  >
    <Toolbar>
      <Box
        sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}
      >
        <img
          src="https://preview.uxpin.com/external-url"
          alt="BuildConnect Logo"
          width={40}
          height={40}
        />
        <Typography
          variant="h5"
          sx={{ ml: 1, fontWeight: "bold", color: "#4a90e2" }}
        >
          CuKang
        </Typography>
      </Box>
      <Box
        sx={{ display: "flex", gap: 3, alignItems: "center" }}
      >
        <Link
          href="#"
          sx={{ textDecoration: "none", color: "#2c3e50", fontWeight: 500 }}
        >
          Home
        </Link>
        <Link
          href="#"
          sx={{ textDecoration: "none", color: "#2c3e50", fontWeight: 500 }}
        >
          Services
        </Link>
        <Link
          href="#"
          sx={{ textDecoration: "none", color: "#2c3e50", fontWeight: 500 }}
        >
          Find Workers
        </Link>
        <Link
          href="#"
          sx={{ textDecoration: "none", color: "#2c3e50", fontWeight: 500 }}
        >
          Materials
        </Link>
        <Button
          variant="outlined"
          sx={{ color: "#4a90e2", borderColor: "#4a90e2" }}
        >
          Sign In
        </Button>
        <Button
          variant="contained"
          sx={{ backgroundColor: "#4a90e2", color: "white" }}
        >
          Get Started
        </Button>
      </Box>
    </Toolbar>
  </AppBar>
  <Box
    sx={{ background: "linear-gradient(135deg, #4a90e2 0%, #357abd 100%)", color: "white", py: 8, px: 4, textAlign: "center" }}
  >
    <Container
      maxWidth="lg"
    >
      <Typography
        variant="h2"
        sx={{ fontWeight: "bold", mb: 3 }}
      >
        Create The Best Experience In Building a House
      </Typography>
      <Typography
        variant="h5"
        sx={{ mb: 4, opacity: 0.9 }}
      >
        Terhubung dengan tukang terampil, kontraktor, dan dapatkan material berkualitas semuanya dalam satu platform
      </Typography>
      <Button
        variant="contained"
        size="large"
        sx={{ backgroundColor: "#e74c3c", color: "white", px: 4, py: 2, fontSize: "1.1rem", "&:hover": { backgroundColor: "#c0392b" } }}
      >
        MULAI SEKARANG
      </Button>
    </Container>
  </Box>
  <Box
    sx={{ py: 8, px: 4 }}
  >
    <Container
      maxWidth="lg"
    >
      <Typography
        variant="h3"
        sx={{ textAlign: "center", mb: 6, color: "#2c3e50", fontWeight: "bold" }}
      >
        Why Choose BuildConnect?
      </Typography>
      <Grid
        container={true}
        spacing={4}
      >
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ textAlign: "center", p: 3, height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          >
            <img
              src="https://preview.uxpin.com/external-url"
              alt="Trusted Workers"
              width={64}
              height={64}
            />
            <CardContent>
              <Typography
                variant="h5"
                sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Verified Craftsmen
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#7f8c8d" }}
              >
                Akses ke pekerja dan kontraktor terampil yang telah terverifikasi dan telah mendapatkan ulasan
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ textAlign: "center", p: 3, height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          >
            <img
              src="https://preview.uxpin.com/external-url"
              alt="Affordable Prices"
              width={64}
              height={64}
            />
            <CardContent>
              <Typography
                variant="h5"
                sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Transparent Pricing
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#7f8c8d" }}
              >
                Dapatkan penawaran kompetitif dari berbagai profesional dan pilih yang terbaik berdasarkan budget anda
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ textAlign: "center", p: 3, height: "100%", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
          >
            <img
              src="https://preview.uxpin.com/external-url"
              alt="Quality Materials"
              width={64}
              height={64}
            />
            <CardContent>
              <Typography
                variant="h5"
                sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Quality Materials
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: "#7f8c8d" }}
              >
                Toko mitra yang menawarkan bahan bangunan premium dengan kualitas terjamin 
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
  <Box
    sx={{ backgroundColor: "#ecf0f1", py: 8, px: 4 }}
  >
    <Container
      maxWidth="lg"
    >
      <Typography
        variant="h3"
        sx={{ textAlign: "center", mb: 6, color: "#2c3e50", fontWeight: "bold" }}
      >
        Our Services
      </Typography>
      <Grid
        container={true}
        spacing={4}
      >
        <Grid
          item={true}
          xs={12}
          md={6}
        >
          <Card
            sx={{ p: 4, height: "100%", boxShadow: "0 6px 25px rgba(0,0,0,0.1)" }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <img
                src="https://preview.uxpin.com/external-url"
                alt="Home Renovation"
                width={48}
                height={48}
              />
              <Typography
                variant="h4"
                sx={{ ml: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Home Renovation
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d", mb: 3 }}
            >
              Layanan renovasi rumah lengkap mulai dari renovasi dapur hingga  kamar mandi, dengan pengrajin terampil dan bahan berkualitas.
            </Typography>
            <Button
              variant="outlined"
              sx={{ color: "#4a90e2", borderColor: "#4a90e2" }}
            >
              Learn More
            </Button>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={6}
        >
          <Card
            sx={{ p: 4, height: "100%", boxShadow: "0 6px 25px rgba(0,0,0,0.1)" }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <img
                src="https://preview.uxpin.com/external-url"
                alt="New Construction"
                width={48}
                height={48}
              />
              <Typography
                variant="h4"
                sx={{ ml: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                New Construction
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d", mb: 3 }}
            >
              Bangun rumah impian Anda dari ide awal kontraktor dan arsitek kami yang berpengalaman.
            </Typography>
            <Button
              variant="outlined"
              sx={{ color: "#27ae60", borderColor: "#27ae60" }}
            >
              Learn More
            </Button>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={6}
        >
          <Card
            sx={{ p: 4, height: "100%", boxShadow: "0 6px 25px rgba(0,0,0,0.1)" }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <img
                src="https://preview.uxpin.com/external-url"
                alt="Maintenance"
                width={48}
                height={48}
              />
              <Typography
                variant="h4"
                sx={{ ml: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Home Maintenance
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d", mb: 3 }}
            >
              Layanan pemeliharaan dan perbaikan rutin untuk menjaga rumah Anda dalam kondisi sempurna sepanjang tahun.
            </Typography>
            <Button
              variant="outlined"
              sx={{ color: "#e74c3c", borderColor: "#e74c3c" }}
            >
              Learn More
            </Button>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={6}
        >
          <Card
            sx={{ p: 4, height: "100%", boxShadow: "0 6px 25px rgba(0,0,0,0.1)" }}
          >
            <Box
              sx={{ display: "flex", alignItems: "center", mb: 3 }}
            >
              <img
                src="https://preview.uxpin.com/external-url"
                alt="Material Supply"
                width={48}
                height={48}
              />
              <Typography
                variant="h4"
                sx={{ ml: 2, color: "#2c3e50", fontWeight: "bold" }}
              >
                Material Supply
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d", mb: 3 }}
            >
              Akses ke bahan bangunan berkualitas dari pemasok tepercaya dengan harga yang kompetitif.
            </Typography>
            <Button
              variant="outlined"
              sx={{ color: "#f39c12", borderColor: "#f39c12" }}
            >
              Learn More
            </Button>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
  <Box
    sx={{ py: 8, px: 4 }}
  >
    <Container
      maxWidth="lg"
    >
      <Typography
        variant="h3"
        sx={{ textAlign: "center", mb: 6, color: "#2c3e50", fontWeight: "bold" }}
      >
        How It Works
      </Typography>
      <Grid
        container={true}
        spacing={4}
        sx={{ alignItems: "center" }}
      >
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Box
            sx={{ textAlign: "center" }}
          >
            <Box
              sx={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "#4a90e2", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: "bold", mx: "auto", mb: 3 }}
            >
              1
            </Box>
            <Typography
              variant="h5"
              sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
            >
              Post Your Project
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d" }}
            >
              Jelaskan konstruksi atau renovasi yang anda impikan
            </Typography>
          </Box>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Box
            sx={{ textAlign: "center" }}
          >
            <Box
              sx={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "#27ae60", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: "bold", mx: "auto", mb: 3 }}
            >
              2
            </Box>
            <Typography
              variant="h5"
              sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
            >
              Get Advice
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d" }}
            >
              Mendapatkan penawaran yang berkualitas dari arsitek dan kontraktor terverifikasi
            </Typography>
          </Box>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Box
            sx={{ textAlign: "center" }}
          >
            <Box
              sx={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "#e74c3c", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: "bold", mx: "auto", mb: 3 }}
            >
              3
            </Box>
            <Typography
              variant="h5"
              sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
            >
              Choose & Hire
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d" }}
            >
              Pilih yang terbaik berdasarkan ulasan, harga, dan portofolio
            </Typography>
          </Box>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Box
            sx={{ textAlign: "center" }}
          >
            <Box
              sx={{ width: 80, height: 80, borderRadius: "50%", backgroundColor: "#f39c12", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "2rem", fontWeight: "bold", mx: "auto", mb: 3 }}
            >
              4
            </Box>
            <Typography
              variant="h5"
              sx={{ mb: 2, color: "#2c3e50", fontWeight: "bold" }}
            >
              Get It Done
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#7f8c8d" }}
            >
              Pantau kemajuan dan berkomunikasi langsung melalui platform kami
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  </Box>
  <Box
    sx={{ background: "linear-gradient(135deg, #2c3e50 0%, #34495e 100%)", color: "white", py: 8, px: 4 }}
  >
    <Container
      maxWidth="lg"
    >
      <Typography
        variant="h3"
        sx={{ textAlign: "center", mb: 6, fontWeight: "bold" }}
      >
        What Our Customers Say
      </Typography>
      <Grid
        container={true}
        spacing={4}
      >
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ p: 3, backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
          >
            <Box
              sx={{ display: "flex", mb: 2 }}
            >
              <Rating
                readOnly={true}
                sx={{ color: "#f1c40f" }}
                value={value}
                onChange={(...args) => { let value = args[1]; setValue(value); }}
              />
            </Box>
            <Typography
              variant="body1"
              sx={{ mb: 3, fontStyle: "italic" }}
            >
              "BuildConnect made renovating my kitchen so easy! I found the perfect contractor within hours and the work quality exceeded my expectations."
            </Typography>
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Avatar
                sx={{ bgcolor: "#4a90e2", mr: 2 }}
              >
                S
              </Avatar>
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold" }}
                >
                  Sarah Sechan
                </Typography>
                <Typography
                  variant="caption"
                >
                  Jakarta
                </Typography>
              </Box>
            </Box>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ p: 3, backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
          >
            <Box
              sx={{ display: "flex", mb: 2 }}
            >
              <Rating
                readOnly={true}
                sx={{ color: "#f1c40f" }}
                value={value2}
                onChange={(...args) => { let value2 = args[1]; setValue2(value2); }}
              />
            </Box>
            <Typography
              variant="body1"
              sx={{ mb: 3, fontStyle: "italic" }}
            >
              "The transparency in pricing and quality of craftsmen is outstanding. My home extension project was completed on time and within budget."
            </Typography>
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Avatar
                sx={{ bgcolor: "#27ae60", mr: 2 }}
              >
                R
              </Avatar>
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold" }}
                >
                  Rudi Hartono
                </Typography>
                <Typography
                  variant="caption"
                >
                  Bandung
                </Typography>
              </Box>
            </Box>
          </Card>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={4}
        >
          <Card
            sx={{ p: 3, backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
          >
            <Box
              sx={{ display: "flex", mb: 2 }}
            >
              <Rating
                readOnly={true}
                sx={{ color: "#f1c40f" }}
                value={value4}
                onChange={(...args) => { let value4 = args[1]; setValue4(value4); }}
              />
            </Box>
            <Typography
              variant="body1"
              sx={{ mb: 3, fontStyle: "italic" }}
            >
              "Finally, a platform that connects me directly with reliable workers. The material recommendations saved me both time and money."
            </Typography>
            <Box
              sx={{ display: "flex", alignItems: "center" }}
            >
              <Avatar
                sx={{ bgcolor: "#e74c3c", mr: 2 }}
              >
                M
              </Avatar>
              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: "bold" }}
                >
                  Maya Sari
                </Typography>
                <Typography
                  variant="caption"
                >
                  Surabaya
                </Typography>
              </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
  <Box
    sx={{ backgroundColor: "#4a90e2", color: "white", py: 6, px: 4, textAlign: "center" }}
  >
    <Container
      maxWidth="md"
    >
      <Typography
        variant="h3"
        sx={{ mb: 3, fontWeight: "bold" }}
      >
        Ready to Start Your Project?
      </Typography>
      <Typography
        variant="h6"
        sx={{ mb: 4, opacity: 0.9 }}
      >
        Bergabunglah dengan ribuan pelanggan yang puas yang mengubah rumah mereka dengan CuKang
      </Typography>
      <Box
        sx={{ display: "flex", gap: 2, justifyContent: "center" }}
      >
        <Button
          variant="contained"
          size="large"
          sx={{ backgroundColor: "#e74c3c", color: "white", px: 4, "&:hover": { backgroundColor: "#c0392b" } }}
        >
          MULAI SEKARANG
        </Button>
        <Button
          variant="outlined"
          size="large"
          sx={{ borderColor: "white", color: "white", px: 4 }}
        >
          TEMUKAN TUKANG
        </Button>
      </Box>
    </Container>
  </Box>
  <Box
    sx={{ backgroundColor: "#2c3e50", color: "white", py: 6, px: 4 }}
  >
    <Container
      maxWidth="lg"
    >
      <Grid
        container={true}
        spacing={4}
      >
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", mb: 3 }}
          >
            <img
              src="https://preview.uxpin.com/external-url"
              alt="BuildConnect Logo"
              width={40}
              height={40}
            />
            <Typography
              variant="h5"
              sx={{ ml: 1, fontWeight: "bold", color: "#4a90e2" }}
            >
              CuKang
            </Typography>
          </Box>
          <Typography
            variant="body2"
            sx={{ opacity: 0.8 }}
          >
            Menghubungkan pemilik rumah dengan tukang terampil dan material berkualitas di seluruh Indonesia.
          </Typography>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, fontWeight: "bold" }}
          >
            Services
          </Typography>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Home Renovation
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            New Construction
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Maintenance
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Material Supply
          </Link>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, fontWeight: "bold" }}
          >
            Company
          </Typography>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            About Us
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Careers
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Press
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Contact
          </Link>
        </Grid>
        <Grid
          item={true}
          xs={12}
          md={3}
        >
          <Typography
            variant="h6"
            sx={{ mb: 2, fontWeight: "bold" }}
          >
            Support
          </Typography>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Help Center
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Safety
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Terms of Service
          </Link>
          <Link
            href="#"
            sx={{ display: "block", color: "inherit", textDecoration: "none", mb: 1, opacity: 0.8 }}
          >
            Privacy Policy
          </Link>
        </Grid>
      </Grid>
      <Divider
        sx={{ my: 4, borderColor: "rgba(255,255,255,0.2)" }}
      />
      <Typography
        variant="body2"
        sx={{ textAlign: "center", opacity: 0.6 }}
      >
        © 2024 BuildConnect. All rights reserved. Made with ❤️ in Indonesia
      </Typography>
    </Container>
  </Box>
</Box>);
}