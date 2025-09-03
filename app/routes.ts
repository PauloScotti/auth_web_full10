import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("pages/login.tsx"),
    route('users', 'pages/users/list.tsx'),
    route('register', 'pages/register.tsx'),
    route('users/edit/:id', 'pages/users/edit/index.tsx'),
    route('roles', 'pages/roles/index.tsx'),
    route('roles/register', 'pages/roles/register.tsx'),
    route('roles/edit/:id', 'pages/roles/edit/index.tsx')
] satisfies RouteConfig;
