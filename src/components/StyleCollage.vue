<script setup>
</script>

<template>
  <section class="style-collage">
    <div class="container">
      <!-- Top grid: 2-column layout (summer left, 2 cards stacked right) -->
      <div class="collage-top">
        <!-- Large left card: Color of Summer Outfit -->
        <div class="collage-card card-summer">
          <img
            src="/src/assets/styleCollage/image1.png"
            alt="Color of Summer Outfit"
          />
          <div class="card-overlay">
            <h3 class="card-title">Color of Summer Outfit</h3>
            <p class="card-desc">
              100+ Collections for your outfit inspirations in this summer.
            </p>
            <button class="btn-outline-light">TEXT HERE</button>
          </div>
        </div>

        <!-- Right column -->
        <div class="collage-right">
          <!-- Right top: Outdoor Active -->
          <div class="collage-card card-outdoor">
            <img
              src="/src/assets/styleCollage/image2.png"
              alt="Outdoor Active"
            />
            <span class="card-badge">Outdoor Active</span>
          </div>

          <!-- Right bottom: Casual Comfort -->
          <div class="collage-card card-casual-comfort">
            <img
              src="/src/assets/styleCollage/image3.png"
              alt="Casual Comfort"
            />
            <span class="card-badge">Casual Comfort</span>
          </div>
        </div>
      </div>

      <!-- Bottom row: 3 columns -->
      <div class="collage-bottom">
        <!-- Bottom left: Casual Inspirations -->
        <div class="collage-card card-inspirations">
          <h4 class="card-subtitle">Casual Inspirations</h4>
          <p class="card-text">
            Our favorite combinations for casual outfit that can inspire you to
            apply on your daily activity.
          </p>
          <button class="btn-outline-dark">TEXT HERE</button>
        </div>

        <!-- Bottom center: Say it with Shirt -->
        <div class="collage-card card-shirt">
          <img
            src="/src/assets/styleCollage/image4.png"
            alt="Say it with Shirt"
          />
          <div class="card-float-label">
            <span>Say it with Shirt</span>
            <span class="arrow-icon">→</span>
          </div>
        </div>

        <!-- Bottom right: Funky never get old -->
        <div class="collage-card card-funky">
          <img
            src="/src/assets/styleCollage/image5.png"
            alt="Funky never get old"
          />
          <div class="card-float-label">
            <span>Funky never get old</span>
            <span class="arrow-icon">→</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.style-collage {
  padding: 60px 0;
}

/* ===== Top section: 2-column layout ===== */
.collage-top {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.collage-right {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ===== Bottom section: 3-column layout ===== */
.collage-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
}

/* ===== Card Base ===== */
.collage-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
}

.collage-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* ===== Summer Card ===== */
.card-summer {
  min-height: 520px;
  position: relative;
}

.card-summer img {
  height: 100%;
}

.card-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 36px 28px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, transparent 100%);
  color: #fff;
}

.card-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 8px;
  line-height: 1.2;
}

.card-desc {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 16px;
  max-width: 360px;
  line-height: 1.5;
}

.btn-outline-light {
  display: inline-block;
  padding: 10px 28px;
  border: 2px solid #fff;
  border-radius: 50px;
  background: transparent;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: all 0.25s;
}

.btn-outline-light:hover {
  background: #fff;
  color: #000;
}

/* ===== Right column cards ===== */
.card-outdoor,
.card-casual-comfort {
  min-height: 180px;
}

.card-badge {
  position: absolute;
  bottom: 16px;
  left: 16px;
  background: rgba(255, 255, 255, 0.92);
  color: #000;
  padding: 8px 16px;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

/* ===== Casual Inspirations (text card) ===== */
.card-inspirations {
  background: #f5f5f5;
  padding: 32px 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.card-subtitle {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #000;
}

.card-text {
  font-size: 13px;
  color: #555;
  line-height: 1.6;
  margin-bottom: 18px;
}

.btn-outline-dark {
  display: inline-block;
  padding: 10px 28px;
  border: 2px solid #000;
  border-radius: 50px;
  background: transparent;
  color: #000;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: all 0.25s;
  align-self: flex-start;
}

.btn-outline-dark:hover {
  background: #000;
  color: #fff;
}

/* ===== Bottom cards with images ===== */
.card-shirt,
.card-funky {
  min-height: 200px;
}

/* ===== Float label with arrow ===== */
.card-float-label {
  position: absolute;
  bottom: 16px;
  left: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.92);
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  color: #000;
}

.arrow-icon {
  font-size: 18px;
  font-weight: 700;
}

/* ===== Responsive ===== */
@media (max-width: 900px) {
  .collage-top {
    grid-template-columns: 1fr;
  }

  .collage-bottom {
    grid-template-columns: 1fr 1fr;
  }

  .card-summer {
    min-height: 380px;
  }

  .card-inspirations {
    grid-column: 1 / -1;
  }
}

@media (max-width: 600px) {
  .collage-bottom {
    grid-template-columns: 1fr;
  }

  .card-title {
    font-size: 24px;
  }
}
</style>
