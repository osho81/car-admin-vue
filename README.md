# car-admin-vue

Vue 3 port of the car-admin-react project. All functionality is preserved.

## Tech stack

| React (original)              | Vue (this project)              |
|-------------------------------|---------------------------------|
| React 18 + CRA                | Vue 3 + Vite                    |
| React Router v6               | Vue Router v4                   |
| @react-keycloak/web           | keycloak-js (direct, global)    |
| react-bootstrap               | Bootstrap 5 (plain HTML/classes)|
| @fortawesome/react-fontawesome| @fortawesome/vue-fontawesome    |
| useState / useEffect          | data() / mounted() / watch      |
| useNavigate                   | this.$router.push()             |
| useParams                     | this.$route.params              |
| useKeycloak()                 | this.$keycloak (global property)|

## Setup

```bash
npm install
npm run dev
```

App runs on http://localhost:3000

## Notes

- Keycloak config is in `src/main.js` (same settings as original `App.js`)
- API base URLs are unchanged in `src/services/`
- Bootstrap navbar dropdowns require Bootstrap JS — it is bundled via `bootstrap` npm package;
  add `import 'bootstrap/dist/js/bootstrap.bundle.min.js'` to `main.js` if dropdowns don't open.
