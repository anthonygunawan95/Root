--
-- PostgreSQL database dump
--

-- Dumped from database version 13.21 (Debian 13.21-1.pgdg120+1)
-- Dumped by pg_dump version 13.21 (Debian 13.21-1.pgdg120+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: analytics; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA analytics;


ALTER SCHEMA analytics OWNER TO postgres;

--
-- Name: balance; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA balance;


ALTER SCHEMA balance OWNER TO postgres;

--
-- Name: calendar; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA calendar;


ALTER SCHEMA calendar OWNER TO postgres;

--
-- Name: content; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA content;


ALTER SCHEMA content OWNER TO postgres;

--
-- Name: fundraising; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA fundraising;


ALTER SCHEMA fundraising OWNER TO postgres;

--
-- Name: hdb_catalog; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA hdb_catalog;


ALTER SCHEMA hdb_catalog OWNER TO postgres;

--
-- Name: link; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA link;


ALTER SCHEMA link OWNER TO postgres;

--
-- Name: oauth; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA oauth;


ALTER SCHEMA oauth OWNER TO postgres;

--
-- Name: payments; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA payments;


ALTER SCHEMA payments OWNER TO postgres;

--
-- Name: profile; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA profile;


ALTER SCHEMA profile OWNER TO postgres;

--
-- Name: qna; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA qna;


ALTER SCHEMA qna OWNER TO postgres;

--
-- Name: referrals; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA referrals;


ALTER SCHEMA referrals OWNER TO postgres;

--
-- Name: requests; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA requests;


ALTER SCHEMA requests OWNER TO postgres;

--
-- Name: store; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA store;


ALTER SCHEMA store OWNER TO postgres;

--
-- Name: tips; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA tips;


ALTER SCHEMA tips OWNER TO postgres;

--
-- Name: pgcrypto; Type: EXTENSION; Schema: -; Owner: -
--

CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public;


--
-- Name: EXTENSION pgcrypto; Type: COMMENT; Schema: -; Owner: 
--

COMMENT ON EXTENSION pgcrypto IS 'cryptographic functions';


--
-- Name: userrole; Type: TYPE; Schema: oauth; Owner: postgres
--

CREATE TYPE oauth.userrole AS ENUM (
    'creator',
    'user'
);


ALTER TYPE oauth.userrole OWNER TO postgres;

--
-- Name: payment_status; Type: TYPE; Schema: payments; Owner: postgres
--

CREATE TYPE payments.payment_status AS ENUM (
    'pending',
    'processing',
    'completed',
    'failed',
    'refunded'
);


ALTER TYPE payments.payment_status OWNER TO postgres;

--
-- Name: fee_taker; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.fee_taker AS ENUM (
    'creator',
    'supporter'
);


ALTER TYPE public.fee_taker OWNER TO postgres;

--
-- Name: fundraising_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.fundraising_status AS ENUM (
    'live',
    'succeed',
    'failed',
    'draft',
    'deleted'
);


ALTER TYPE public.fundraising_status OWNER TO postgres;

--
-- Name: payment_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.payment_status AS ENUM (
    'pending',
    'processing',
    'completed',
    'failed',
    'refunded'
);


ALTER TYPE public.payment_status OWNER TO postgres;

--
-- Name: product_status; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.product_status AS ENUM (
    'active',
    'inactive',
    'draft',
    'deleted'
);


ALTER TYPE public.product_status OWNER TO postgres;

--
-- Name: product_type; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.product_type AS ENUM (
    'calendar',
    'course',
    'chat',
    'qa',
    'content',
    'fundraising',
    'tips',
    'request',
    'link'
);


ALTER TYPE public.product_type OWNER TO postgres;

--
-- Name: user_role; Type: TYPE; Schema: public; Owner: postgres
--

CREATE TYPE public.user_role AS ENUM (
    'creator',
    'user'
);


ALTER TYPE public.user_role OWNER TO postgres;

--
-- Name: product_status; Type: TYPE; Schema: store; Owner: postgres
--

CREATE TYPE store.product_status AS ENUM (
    'active',
    'inactive',
    'draft'
);


ALTER TYPE store.product_status OWNER TO postgres;

--
-- Name: product_type; Type: TYPE; Schema: store; Owner: postgres
--

CREATE TYPE store.product_type AS ENUM (
    'calendar',
    'course',
    'chat',
    'qa',
    'content'
);


ALTER TYPE store.product_type OWNER TO postgres;

--
-- Name: set_current_timestamp_updated_at(); Type: FUNCTION; Schema: calendar; Owner: postgres
--

CREATE FUNCTION calendar.set_current_timestamp_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updated_at" = NOW();
  RETURN _new;
END;
$$;


ALTER FUNCTION calendar.set_current_timestamp_updated_at() OWNER TO postgres;

--
-- Name: gen_hasura_uuid(); Type: FUNCTION; Schema: hdb_catalog; Owner: postgres
--

CREATE FUNCTION hdb_catalog.gen_hasura_uuid() RETURNS uuid
    LANGUAGE sql
    AS $$select gen_random_uuid()$$;


ALTER FUNCTION hdb_catalog.gen_hasura_uuid() OWNER TO postgres;

--
-- Name: set_current_timestamp_updated_at(); Type: FUNCTION; Schema: oauth; Owner: postgres
--

CREATE FUNCTION oauth.set_current_timestamp_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updated_at" = NOW();
  RETURN _new;
END;
$$;


ALTER FUNCTION oauth.set_current_timestamp_updated_at() OWNER TO postgres;

--
-- Name: set_current_timestamp_updatedAt(); Type: FUNCTION; Schema: store; Owner: postgres
--

CREATE FUNCTION store."set_current_timestamp_updatedAt"() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
DECLARE
  _new record;
BEGIN
  _new := NEW;
  _new."updatedAt" = NOW();
  RETURN _new;
END;
$$;


ALTER FUNCTION store."set_current_timestamp_updatedAt"() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: daily_store_metrics; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.daily_store_metrics (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "creatorID" character varying NOT NULL,
    date timestamp with time zone NOT NULL,
    views integer NOT NULL,
    clicks integer NOT NULL,
    orders integer NOT NULL,
    revenues numeric NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE analytics.daily_store_metrics OWNER TO postgres;

--
-- Name: mixpanel_export_jobs; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.mixpanel_export_jobs (
    "ID" integer NOT NULL,
    "timestamp" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE analytics.mixpanel_export_jobs OWNER TO postgres;

--
-- Name: mixpanel_exporter_run_ID_seq; Type: SEQUENCE; Schema: analytics; Owner: postgres
--

CREATE SEQUENCE analytics."mixpanel_exporter_run_ID_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE analytics."mixpanel_exporter_run_ID_seq" OWNER TO postgres;

--
-- Name: mixpanel_exporter_run_ID_seq; Type: SEQUENCE OWNED BY; Schema: analytics; Owner: postgres
--

ALTER SEQUENCE analytics."mixpanel_exporter_run_ID_seq" OWNED BY analytics.mixpanel_export_jobs."ID";


--
-- Name: monthly_store_metrics; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.monthly_store_metrics (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "creatorID" character varying NOT NULL,
    month integer NOT NULL,
    year integer NOT NULL,
    views integer NOT NULL,
    clicks integer NOT NULL,
    orders integer NOT NULL,
    revenues integer NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE analytics.monthly_store_metrics OWNER TO postgres;

--
-- Name: product_clicks; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.product_clicks (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    "productName" character varying NOT NULL,
    "productType" character varying NOT NULL,
    "creatorID" character varying NOT NULL,
    country character varying NOT NULL,
    city character varying NOT NULL,
    region character varying NOT NULL,
    "mixpanelDeviceID" character varying NOT NULL,
    os character varying NOT NULL,
    device character varying NOT NULL,
    browser character varying NOT NULL,
    "screenWidth" integer NOT NULL,
    "screenHeight" integer NOT NULL,
    "referringDomain" character varying NOT NULL,
    url character varying NOT NULL,
    "mpInsertID" character varying NOT NULL,
    "viewedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    date date DEFAULT now() NOT NULL
);


ALTER TABLE analytics.product_clicks OWNER TO postgres;

--
-- Name: product_purchases; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.product_purchases (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    "productName" character varying NOT NULL,
    "productType" character varying NOT NULL,
    "creatorID" character varying NOT NULL,
    country character varying NOT NULL,
    city character varying NOT NULL,
    region character varying NOT NULL,
    "mixpanelDeviceID" character varying NOT NULL,
    os character varying NOT NULL,
    device character varying NOT NULL,
    browser character varying NOT NULL,
    "screenWidth" integer NOT NULL,
    "screenHeight" integer NOT NULL,
    "referringDomain" character varying NOT NULL,
    url character varying NOT NULL,
    "mpInsertID" character varying NOT NULL,
    "viewedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    date date DEFAULT now() NOT NULL,
    amount integer NOT NULL,
    "isFree" boolean NOT NULL
);


ALTER TABLE analytics.product_purchases OWNER TO postgres;

--
-- Name: product_views; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.product_views (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    "ipAddress" character varying NOT NULL,
    "userAgent" character varying NOT NULL,
    referrer character varying,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    date date DEFAULT now() NOT NULL,
    "creatorID" character varying DEFAULT ' '::character varying NOT NULL,
    "viewedAt" timestamp with time zone DEFAULT now(),
    "durationSeconds" integer,
    country character varying,
    city character varying,
    region character varying,
    "mixpanelDeviceID" character varying,
    os character varying,
    device character varying,
    browser character varying,
    "screenWidth" integer,
    "screenHeight" integer,
    "referringDomain" character varying,
    url character varying,
    "mpInsertID" character varying,
    "productName" character varying,
    "productType" character varying
);


ALTER TABLE analytics.product_views OWNER TO postgres;

--
-- Name: store_metrics; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.store_metrics (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "storeID" uuid NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    views integer DEFAULT 0,
    orders integer DEFAULT 0,
    revenues numeric(10,2) DEFAULT 0,
    metrics jsonb DEFAULT '{}'::jsonb,
    clicks integer DEFAULT 0,
    "creatorID" character varying DEFAULT ' '::character varying NOT NULL
);


ALTER TABLE analytics.store_metrics OWNER TO postgres;

--
-- Name: store_views; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.store_views (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "storeID" uuid NOT NULL,
    "ipAddress" character varying NOT NULL,
    "userAgent" character varying NOT NULL,
    referrer character varying,
    "viewedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "durationSeconds" integer,
    country character varying,
    city character varying,
    date date DEFAULT now() NOT NULL,
    "creatorID" character varying DEFAULT ' '::character varying NOT NULL,
    region character varying,
    "mixpanelDeviceID" character varying,
    os character varying,
    device character varying,
    browser character varying,
    "screenWidth" integer,
    "screenHeight" integer,
    "referringDomain" character varying,
    url character varying,
    "mpInsertID" character varying
);


ALTER TABLE analytics.store_views OWNER TO postgres;

--
-- Name: weekly_store_metrics; Type: TABLE; Schema: analytics; Owner: postgres
--

CREATE TABLE analytics.weekly_store_metrics (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "creatorID" character varying NOT NULL,
    "weekStartDate" timestamp with time zone NOT NULL,
    "weekNumber" integer NOT NULL,
    views integer NOT NULL,
    clicks integer NOT NULL,
    orders integer NOT NULL,
    revenues numeric NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE analytics.weekly_store_metrics OWNER TO postgres;

--
-- Name: balance_history; Type: TABLE; Schema: balance; Owner: postgres
--

CREATE TABLE balance.balance_history (
    id integer NOT NULL,
    user_id text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    amount bigint NOT NULL,
    type text NOT NULL,
    transaction_type text NOT NULL,
    reference_id text NOT NULL
);


ALTER TABLE balance.balance_history OWNER TO postgres;

--
-- Name: TABLE balance_history; Type: COMMENT; Schema: balance; Owner: postgres
--

COMMENT ON TABLE balance.balance_history IS 'To record balance history of a user';


--
-- Name: balance_history_id_seq; Type: SEQUENCE; Schema: balance; Owner: postgres
--

CREATE SEQUENCE balance.balance_history_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE balance.balance_history_id_seq OWNER TO postgres;

--
-- Name: balance_history_id_seq; Type: SEQUENCE OWNED BY; Schema: balance; Owner: postgres
--

ALTER SEQUENCE balance.balance_history_id_seq OWNED BY balance.balance_history.id;


--
-- Name: user_balance; Type: TABLE; Schema: balance; Owner: postgres
--

CREATE TABLE balance.user_balance (
    id integer NOT NULL,
    user_id text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    amount bigint NOT NULL,
    is_withdrawable boolean DEFAULT true NOT NULL
);


ALTER TABLE balance.user_balance OWNER TO postgres;

--
-- Name: user_balance_id_seq; Type: SEQUENCE; Schema: balance; Owner: postgres
--

CREATE SEQUENCE balance.user_balance_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE balance.user_balance_id_seq OWNER TO postgres;

--
-- Name: user_balance_id_seq; Type: SEQUENCE OWNED BY; Schema: balance; Owner: postgres
--

ALTER SEQUENCE balance.user_balance_id_seq OWNED BY balance.user_balance.id;


--
-- Name: availability; Type: TABLE; Schema: calendar; Owner: postgres
--

CREATE TABLE calendar.availability (
    "productID" uuid NOT NULL,
    "rrulePattern" text,
    "slotDuration" integer NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "startDate" timestamp with time zone DEFAULT now() NOT NULL,
    "endDate" timestamp with time zone DEFAULT now() NOT NULL,
    "availabilityJson" jsonb DEFAULT jsonb_build_object() NOT NULL,
    updated_at timestamp with time zone DEFAULT now(),
    timezone text DEFAULT 'Asia/Jakarta'::text
);


ALTER TABLE calendar.availability OWNER TO postgres;

--
-- Name: bookings; Type: TABLE; Schema: calendar; Owner: postgres
--

CREATE TABLE calendar.bookings (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    "userID" text,
    start timestamp with time zone NOT NULL,
    "end" timestamp with time zone NOT NULL,
    status character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "googleMeetURL" text,
    "userEmail" character varying NOT NULL,
    index integer NOT NULL,
    "reasonRejected" text,
    "paymentOrderID" uuid
);


ALTER TABLE calendar.bookings OWNER TO postgres;

--
-- Name: bookings_index_seq; Type: SEQUENCE; Schema: calendar; Owner: postgres
--

CREATE SEQUENCE calendar.bookings_index_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE calendar.bookings_index_seq OWNER TO postgres;

--
-- Name: bookings_index_seq; Type: SEQUENCE OWNED BY; Schema: calendar; Owner: postgres
--

ALTER SEQUENCE calendar.bookings_index_seq OWNED BY calendar.bookings.index;


--
-- Name: exceptions; Type: TABLE; Schema: calendar; Owner: postgres
--

CREATE TABLE calendar.exceptions (
    "productID" uuid NOT NULL,
    start timestamp with time zone NOT NULL,
    "end" timestamp with time zone NOT NULL,
    type character varying NOT NULL,
    "createdAt" timestamp with time zone NOT NULL
);


ALTER TABLE calendar.exceptions OWNER TO postgres;

--
-- Name: course_details; Type: TABLE; Schema: content; Owner: postgres
--

CREATE TABLE content.course_details (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    title character varying(255) NOT NULL,
    description text,
    duration integer,
    level character varying(50)
);


ALTER TABLE content.course_details OWNER TO postgres;

--
-- Name: course_sections; Type: TABLE; Schema: content; Owner: postgres
--

CREATE TABLE content.course_sections (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "courseID" uuid NOT NULL,
    title character varying(255) NOT NULL,
    "contentURL" text,
    "orderIndex" integer NOT NULL
);


ALTER TABLE content.course_sections OWNER TO postgres;

--
-- Name: pay_per_view_content; Type: TABLE; Schema: content; Owner: postgres
--

CREATE TABLE content.pay_per_view_content (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    "fileURL" text NOT NULL,
    "createdAt" timestamp without time zone DEFAULT now() NOT NULL,
    index integer NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    stock integer,
    CONSTRAINT content_stock_nonnegative CHECK (((stock IS NULL) OR (stock >= 0)))
);


ALTER TABLE content.pay_per_view_content OWNER TO postgres;

--
-- Name: pay_per_view_content_index_seq; Type: SEQUENCE; Schema: content; Owner: postgres
--

CREATE SEQUENCE content.pay_per_view_content_index_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE content.pay_per_view_content_index_seq OWNER TO postgres;

--
-- Name: pay_per_view_content_index_seq; Type: SEQUENCE OWNED BY; Schema: content; Owner: postgres
--

ALTER SEQUENCE content.pay_per_view_content_index_seq OWNED BY content.pay_per_view_content.index;


--
-- Name: campaign_categories; Type: TABLE; Schema: fundraising; Owner: postgres
--

CREATE TABLE fundraising.campaign_categories (
    "ID" uuid NOT NULL,
    name character varying NOT NULL,
    description text NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE fundraising.campaign_categories OWNER TO postgres;

--
-- Name: campaign_category_relations; Type: TABLE; Schema: fundraising; Owner: postgres
--

CREATE TABLE fundraising.campaign_category_relations (
    "campaignID" uuid NOT NULL,
    "categoryID" uuid NOT NULL
);


ALTER TABLE fundraising.campaign_category_relations OWNER TO postgres;

--
-- Name: campaign_updates; Type: TABLE; Schema: fundraising; Owner: postgres
--

CREATE TABLE fundraising.campaign_updates (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "campaignID" uuid NOT NULL,
    title character varying NOT NULL,
    content text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE fundraising.campaign_updates OWNER TO postgres;

--
-- Name: campaigns; Type: TABLE; Schema: fundraising; Owner: postgres
--

CREATE TABLE fundraising.campaigns (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying NOT NULL,
    "productID" uuid NOT NULL,
    "creatorID" character varying NOT NULL,
    deadline timestamp with time zone,
    amount bigint NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    status public.fundraising_status DEFAULT 'live'::public.fundraising_status NOT NULL
);


ALTER TABLE fundraising.campaigns OWNER TO postgres;

--
-- Name: contributions; Type: TABLE; Schema: fundraising; Owner: postgres
--

CREATE TABLE fundraising.contributions (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "campaignID" uuid NOT NULL,
    "userEmail" character varying NOT NULL,
    amount integer NOT NULL,
    message text NOT NULL,
    "isAnonymous" boolean NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "paymentOrderID" uuid
);


ALTER TABLE fundraising.contributions OWNER TO postgres;

--
-- Name: hdb_action_log; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_action_log (
    id uuid DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    action_name text,
    input_payload jsonb NOT NULL,
    request_headers jsonb NOT NULL,
    session_variables jsonb NOT NULL,
    response_payload jsonb,
    errors jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    response_received_at timestamp with time zone,
    status text NOT NULL,
    CONSTRAINT hdb_action_log_status_check CHECK ((status = ANY (ARRAY['created'::text, 'processing'::text, 'completed'::text, 'error'::text])))
);


ALTER TABLE hdb_catalog.hdb_action_log OWNER TO postgres;

--
-- Name: hdb_cron_event_invocation_logs; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_cron_event_invocation_logs (
    id text DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    event_id text,
    status integer,
    request json,
    response json,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE hdb_catalog.hdb_cron_event_invocation_logs OWNER TO postgres;

--
-- Name: hdb_cron_events; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_cron_events (
    id text DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    trigger_name text NOT NULL,
    scheduled_time timestamp with time zone NOT NULL,
    status text DEFAULT 'scheduled'::text NOT NULL,
    tries integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    next_retry_at timestamp with time zone,
    CONSTRAINT valid_status CHECK ((status = ANY (ARRAY['scheduled'::text, 'locked'::text, 'delivered'::text, 'error'::text, 'dead'::text])))
);


ALTER TABLE hdb_catalog.hdb_cron_events OWNER TO postgres;

--
-- Name: hdb_metadata; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_metadata (
    id integer NOT NULL,
    metadata json NOT NULL,
    resource_version integer DEFAULT 1 NOT NULL
);


ALTER TABLE hdb_catalog.hdb_metadata OWNER TO postgres;

--
-- Name: hdb_scheduled_event_invocation_logs; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_scheduled_event_invocation_logs (
    id text DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    event_id text,
    status integer,
    request json,
    response json,
    created_at timestamp with time zone DEFAULT now()
);


ALTER TABLE hdb_catalog.hdb_scheduled_event_invocation_logs OWNER TO postgres;

--
-- Name: hdb_scheduled_events; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_scheduled_events (
    id text DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    webhook_conf json NOT NULL,
    scheduled_time timestamp with time zone NOT NULL,
    retry_conf json,
    payload json,
    header_conf json,
    status text DEFAULT 'scheduled'::text NOT NULL,
    tries integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now(),
    next_retry_at timestamp with time zone,
    comment text,
    CONSTRAINT valid_status CHECK ((status = ANY (ARRAY['scheduled'::text, 'locked'::text, 'delivered'::text, 'error'::text, 'dead'::text])))
);


ALTER TABLE hdb_catalog.hdb_scheduled_events OWNER TO postgres;

--
-- Name: hdb_schema_notifications; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_schema_notifications (
    id integer NOT NULL,
    notification json NOT NULL,
    resource_version integer DEFAULT 1 NOT NULL,
    instance_id uuid NOT NULL,
    updated_at timestamp with time zone DEFAULT now(),
    CONSTRAINT hdb_schema_notifications_id_check CHECK ((id = 1))
);


ALTER TABLE hdb_catalog.hdb_schema_notifications OWNER TO postgres;

--
-- Name: hdb_version; Type: TABLE; Schema: hdb_catalog; Owner: postgres
--

CREATE TABLE hdb_catalog.hdb_version (
    hasura_uuid uuid DEFAULT hdb_catalog.gen_hasura_uuid() NOT NULL,
    version text NOT NULL,
    upgraded_on timestamp with time zone NOT NULL,
    cli_state jsonb DEFAULT '{}'::jsonb NOT NULL,
    console_state jsonb DEFAULT '{}'::jsonb NOT NULL
);


ALTER TABLE hdb_catalog.hdb_version OWNER TO postgres;

--
-- Name: clicks; Type: TABLE; Schema: link; Owner: postgres
--

CREATE TABLE link.clicks (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    "linkID" uuid NOT NULL,
    "ipAddress" character varying NOT NULL,
    "userAgent" character varying NOT NULL,
    date date DEFAULT now() NOT NULL,
    "creatorID" character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE link.clicks OWNER TO postgres;

--
-- Name: details; Type: TABLE; Schema: link; Owner: postgres
--

CREATE TABLE link.details (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    url text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE link.details OWNER TO postgres;

--
-- Name: google; Type: TABLE; Schema: oauth; Owner: postgres
--

CREATE TABLE oauth.google (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    "accessToken" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "expiresAt" timestamp with time zone NOT NULL
);


ALTER TABLE oauth.google OWNER TO postgres;

--
-- Name: meta; Type: TABLE; Schema: oauth; Owner: postgres
--

CREATE TABLE oauth.meta (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "accessToken" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "expiresAt" timestamp with time zone NOT NULL,
    "userID" character varying NOT NULL
);


ALTER TABLE oauth.meta OWNER TO postgres;

--
-- Name: tiktok; Type: TABLE; Schema: oauth; Owner: postgres
--

CREATE TABLE oauth.tiktok (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    "accessToken" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "expiresAt" timestamp with time zone NOT NULL
);


ALTER TABLE oauth.tiktok OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: oauth; Owner: postgres
--

CREATE TABLE oauth.users (
    email character varying NOT NULL,
    "fullName" character varying NOT NULL,
    "phoneNumber" character varying,
    role public.user_role DEFAULT 'user'::public.user_role,
    "createdAt" timestamp with time zone DEFAULT now(),
    "updatedAt" timestamp with time zone DEFAULT now(),
    "ID" character varying NOT NULL
);


ALTER TABLE oauth.users OWNER TO postgres;

--
-- Name: account_inquiries; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.account_inquiries (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    inquiry_key text NOT NULL,
    bank_code text NOT NULL,
    account_number text NOT NULL,
    status text NOT NULL,
    account_holder text,
    is_virtual_account boolean,
    message text,
    raw jsonb,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    "userID" character varying NOT NULL
);


ALTER TABLE payments.account_inquiries OWNER TO postgres;

--
-- Name: bank_accounts; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.bank_accounts (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "accountNumber" character varying NOT NULL,
    "bankCode" character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "userID" character varying NOT NULL,
    "accountHolder" character varying
);


ALTER TABLE payments.bank_accounts OWNER TO postgres;

--
-- Name: orders; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.orders (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productID" uuid NOT NULL,
    amount numeric(10,2) NOT NULL,
    "paymentProvider" character varying(50) NOT NULL,
    "paymentStatus" payments.payment_status DEFAULT 'pending'::payments.payment_status NOT NULL,
    "paymentDetails" jsonb DEFAULT '{}'::jsonb,
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "creatorID" character varying NOT NULL,
    "productType" character varying NOT NULL,
    "userEmail" character varying NOT NULL,
    metadata jsonb
);


ALTER TABLE payments.orders OWNER TO postgres;

--
-- Name: otps; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.otps (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    "withdrawalRequestID" uuid NOT NULL,
    "otpHash" character varying NOT NULL,
    "isUsed" boolean NOT NULL,
    "attemptCount" integer DEFAULT 0 NOT NULL,
    "deliveryMethod" character varying DEFAULT 'email'::character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "expiresAt" timestamp with time zone NOT NULL
);


ALTER TABLE payments.otps OWNER TO postgres;

--
-- Name: subscriptions; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.subscriptions (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "storeID" uuid NOT NULL,
    "startDate" timestamp with time zone NOT NULL,
    "endDate" timestamp with time zone,
    status character varying(50) NOT NULL,
    "userID" character varying
);


ALTER TABLE payments.subscriptions OWNER TO postgres;

--
-- Name: withdrawals; Type: TABLE; Schema: payments; Owner: postgres
--

CREATE TABLE payments.withdrawals (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    amount numeric(10,2) NOT NULL,
    status character varying(50) NOT NULL,
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "userID" character varying,
    "bankAccountID" uuid NOT NULL,
    reason text,
    "rawCallback" jsonb
);


ALTER TABLE payments.withdrawals OWNER TO postgres;

--
-- Name: discord; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.discord (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    url text NOT NULL,
    "isVerified" boolean NOT NULL,
    "isActive" boolean NOT NULL,
    label character varying,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE profile.discord OWNER TO postgres;

--
-- Name: email; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.email (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    email character varying NOT NULL,
    label character varying,
    "isVerified" boolean NOT NULL,
    "isActive" boolean NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE profile.email OWNER TO postgres;

--
-- Name: service_fees; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.service_fees (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "productType" public.product_type NOT NULL,
    "feeTaker" public.fee_taker NOT NULL,
    "userID" character varying NOT NULL
);


ALTER TABLE profile.service_fees OWNER TO postgres;

--
-- Name: social_links; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.social_links (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    platform character varying(50) NOT NULL,
    username character varying(255) NOT NULL,
    url character varying(255) NOT NULL,
    "isVerified" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "isActive" boolean NOT NULL,
    "userID" character varying NOT NULL
);


ALTER TABLE profile.social_links OWNER TO postgres;

--
-- Name: user_metrics; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.user_metrics (
    "followersCount" integer DEFAULT 0 NOT NULL,
    "followingCount" integer DEFAULT 0,
    "lastActivityAt" timestamp with time zone,
    "updatedAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "userID" character varying
);


ALTER TABLE profile.user_metrics OWNER TO postgres;

--
-- Name: user_profiles; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.user_profiles (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    bio text,
    location character varying(255),
    website character varying(255),
    "avatarURL" character varying(255),
    "bannerURL" character varying(255),
    "phoneNumber" character varying(20),
    birthdate date,
    gender character varying(50),
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    username character varying,
    "userID" character varying NOT NULL
);


ALTER TABLE profile.user_profiles OWNER TO postgres;

--
-- Name: whatsapp; Type: TABLE; Schema: profile; Owner: postgres
--

CREATE TABLE profile.whatsapp (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userID" character varying NOT NULL,
    number character varying NOT NULL,
    "countryCode" character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "isVerified" boolean NOT NULL,
    label character varying,
    "isActive" boolean NOT NULL
);


ALTER TABLE profile.whatsapp OWNER TO postgres;

--
-- Name: answers; Type: TABLE; Schema: qna; Owner: postgres
--

CREATE TABLE qna.answers (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "questionID" uuid NOT NULL,
    "creatorID" character varying NOT NULL,
    "answerText" text NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE qna.answers OWNER TO postgres;

--
-- Name: questions; Type: TABLE; Schema: qna; Owner: postgres
--

CREATE TABLE qna.questions (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userEmail" character varying NOT NULL,
    "creatorID" character varying NOT NULL,
    "productID" uuid NOT NULL,
    "questionText" text NOT NULL,
    status character varying NOT NULL,
    "isPublic" boolean DEFAULT false NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "expiresAt" timestamp with time zone,
    "reasonRejected" character varying,
    "paymentOrderID" uuid
);


ALTER TABLE qna.questions OWNER TO postgres;

--
-- Name: referrals; Type: TABLE; Schema: referrals; Owner: postgres
--

CREATE TABLE referrals.referrals (
    "userID" character varying NOT NULL,
    "referrerID" character varying NOT NULL,
    code character varying NOT NULL,
    "expiresAt" timestamp with time zone NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "percentageBips" numeric NOT NULL
);


ALTER TABLE referrals.referrals OWNER TO postgres;

--
-- Name: referrers; Type: TABLE; Schema: referrals; Owner: postgres
--

CREATE TABLE referrals.referrers (
    "ID" character varying NOT NULL,
    code character varying NOT NULL,
    "lowercaseCode" character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE referrals.referrers OWNER TO postgres;

--
-- Name: requests; Type: TABLE; Schema: requests; Owner: postgres
--

CREATE TABLE requests.requests (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userEmail" character varying NOT NULL,
    "creatorID" character varying NOT NULL,
    subject character varying NOT NULL,
    description text NOT NULL,
    "fileURL" character varying,
    status character varying DEFAULT 'pending'::character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "productID" uuid NOT NULL
);


ALTER TABLE requests.requests OWNER TO postgres;

--
-- Name: responses; Type: TABLE; Schema: requests; Owner: postgres
--

CREATE TABLE requests.responses (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "requestID" uuid NOT NULL,
    description text NOT NULL,
    "fileURL" character varying,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE requests.responses OWNER TO postgres;

--
-- Name: categories; Type: TABLE; Schema: store; Owner: postgres
--

CREATE TABLE store.categories (
    value character varying NOT NULL,
    display_value character varying NOT NULL
);


ALTER TABLE store.categories OWNER TO postgres;

--
-- Name: products; Type: TABLE; Schema: store; Owner: postgres
--

CREATE TABLE store.products (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "storeID" uuid NOT NULL,
    name character varying(255) NOT NULL,
    price numeric(10,2),
    metadata jsonb DEFAULT '{}'::jsonb,
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" timestamp with time zone DEFAULT now(),
    type public.product_type,
    "ctaText" text,
    index integer DEFAULT 0 NOT NULL,
    "ctaEnabled" boolean DEFAULT false NOT NULL,
    "shortDescription" character varying,
    status public.product_status DEFAULT 'active'::public.product_status NOT NULL,
    "publishedAt" timestamp with time zone,
    discount numeric,
    description jsonb,
    "imageURLs" text[] DEFAULT '{}'::text[] NOT NULL
);


ALTER TABLE store.products OWNER TO postgres;

--
-- Name: store_categories; Type: TABLE; Schema: store; Owner: postgres
--

CREATE TABLE store.store_categories (
    "storeID" uuid NOT NULL,
    category character varying NOT NULL
);


ALTER TABLE store.store_categories OWNER TO postgres;

--
-- Name: stores; Type: TABLE; Schema: store; Owner: postgres
--

CREATE TABLE store.stores (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    name character varying(255) NOT NULL,
    description text,
    slug character varying(255) NOT NULL,
    settings jsonb DEFAULT '{}'::jsonb,
    "isActive" boolean DEFAULT true NOT NULL,
    "createdAt" timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" timestamp with time zone DEFAULT now(),
    "creatorID" character varying NOT NULL,
    "themeID" integer DEFAULT 1 NOT NULL,
    tagline character varying,
    categories text,
    "thankyouMessage" text
);


ALTER TABLE store.stores OWNER TO postgres;

--
-- Name: theme; Type: TABLE; Schema: store; Owner: postgres
--

CREATE TABLE store.theme (
    "ID" integer NOT NULL,
    name character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    price integer DEFAULT 0 NOT NULL,
    category character varying,
    description text
);


ALTER TABLE store.theme OWNER TO postgres;

--
-- Name: theme_ID_seq; Type: SEQUENCE; Schema: store; Owner: postgres
--

CREATE SEQUENCE store."theme_ID_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER TABLE store."theme_ID_seq" OWNER TO postgres;

--
-- Name: theme_ID_seq; Type: SEQUENCE OWNED BY; Schema: store; Owner: postgres
--

ALTER SEQUENCE store."theme_ID_seq" OWNED BY store.theme."ID";


--
-- Name: tips; Type: TABLE; Schema: tips; Owner: postgres
--

CREATE TABLE tips.tips (
    "ID" uuid DEFAULT gen_random_uuid() NOT NULL,
    "userEmail" character varying NOT NULL,
    amount integer NOT NULL,
    "productID" uuid NOT NULL,
    message text NOT NULL,
    "youtubeURL" character varying NOT NULL,
    "createdAt" timestamp with time zone DEFAULT now() NOT NULL,
    "updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
    "isAnonymous" boolean NOT NULL,
    "creatorID" character varying NOT NULL,
    "paymentOrderID" uuid
);


ALTER TABLE tips.tips OWNER TO postgres;

--
-- Name: mixpanel_export_jobs ID; Type: DEFAULT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.mixpanel_export_jobs ALTER COLUMN "ID" SET DEFAULT nextval('analytics."mixpanel_exporter_run_ID_seq"'::regclass);


--
-- Name: balance_history id; Type: DEFAULT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.balance_history ALTER COLUMN id SET DEFAULT nextval('balance.balance_history_id_seq'::regclass);


--
-- Name: user_balance id; Type: DEFAULT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.user_balance ALTER COLUMN id SET DEFAULT nextval('balance.user_balance_id_seq'::regclass);


--
-- Name: bookings index; Type: DEFAULT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.bookings ALTER COLUMN index SET DEFAULT nextval('calendar.bookings_index_seq'::regclass);


--
-- Name: pay_per_view_content index; Type: DEFAULT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.pay_per_view_content ALTER COLUMN index SET DEFAULT nextval('content.pay_per_view_content_index_seq'::regclass);


--
-- Name: theme ID; Type: DEFAULT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.theme ALTER COLUMN "ID" SET DEFAULT nextval('store."theme_ID_seq"'::regclass);


--
-- Name: daily_store_metrics daily_store_metrics_ID_key; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.daily_store_metrics
    ADD CONSTRAINT "daily_store_metrics_ID_key" UNIQUE ("ID");


--
-- Name: daily_store_metrics daily_store_metrics_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.daily_store_metrics
    ADD CONSTRAINT daily_store_metrics_pkey PRIMARY KEY ("ID", "creatorID");


--
-- Name: mixpanel_export_jobs mixpanel_exporter_run_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.mixpanel_export_jobs
    ADD CONSTRAINT mixpanel_exporter_run_pkey PRIMARY KEY ("ID");


--
-- Name: monthly_store_metrics monthly_store_metrics_ID_key; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.monthly_store_metrics
    ADD CONSTRAINT "monthly_store_metrics_ID_key" UNIQUE ("ID");


--
-- Name: monthly_store_metrics monthly_store_metrics_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.monthly_store_metrics
    ADD CONSTRAINT monthly_store_metrics_pkey PRIMARY KEY ("ID", "creatorID");


--
-- Name: product_clicks product_clicks_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_clicks
    ADD CONSTRAINT product_clicks_pkey PRIMARY KEY ("ID");


--
-- Name: product_purchases product_purchases_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_purchases
    ADD CONSTRAINT product_purchases_pkey PRIMARY KEY ("ID");


--
-- Name: product_views product_views_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_views
    ADD CONSTRAINT product_views_pkey PRIMARY KEY ("ID");


--
-- Name: store_metrics store_metrics_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.store_metrics
    ADD CONSTRAINT store_metrics_pkey PRIMARY KEY ("ID");


--
-- Name: store_metrics store_metrics_storeid_date_key; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.store_metrics
    ADD CONSTRAINT store_metrics_storeid_date_key UNIQUE ("storeID", "updatedAt");


--
-- Name: store_views store_views_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.store_views
    ADD CONSTRAINT store_views_pkey PRIMARY KEY ("ID");


--
-- Name: weekly_store_metrics weekly_store_metrics_ID_key; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.weekly_store_metrics
    ADD CONSTRAINT "weekly_store_metrics_ID_key" UNIQUE ("ID");


--
-- Name: weekly_store_metrics weekly_store_metrics_pkey; Type: CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.weekly_store_metrics
    ADD CONSTRAINT weekly_store_metrics_pkey PRIMARY KEY ("ID", "creatorID");


--
-- Name: balance_history balance_history_pkey; Type: CONSTRAINT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.balance_history
    ADD CONSTRAINT balance_history_pkey PRIMARY KEY (id);


--
-- Name: user_balance user_balance_pkey; Type: CONSTRAINT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.user_balance
    ADD CONSTRAINT user_balance_pkey PRIMARY KEY (id);


--
-- Name: user_balance user_balance_user_id_key; Type: CONSTRAINT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.user_balance
    ADD CONSTRAINT user_balance_user_id_key UNIQUE (user_id);


--
-- Name: availability availability_pkey; Type: CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.availability
    ADD CONSTRAINT availability_pkey PRIMARY KEY ("productID");


--
-- Name: bookings bookings_pkey; Type: CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.bookings
    ADD CONSTRAINT bookings_pkey PRIMARY KEY ("ID");


--
-- Name: exceptions exceptions_pkey; Type: CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.exceptions
    ADD CONSTRAINT exceptions_pkey PRIMARY KEY ("productID");


--
-- Name: course_details course_details_pkey; Type: CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.course_details
    ADD CONSTRAINT course_details_pkey PRIMARY KEY ("ID");


--
-- Name: course_sections course_sections_pkey; Type: CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.course_sections
    ADD CONSTRAINT course_sections_pkey PRIMARY KEY ("ID");


--
-- Name: pay_per_view_content pay_per_view_content_pkey; Type: CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.pay_per_view_content
    ADD CONSTRAINT pay_per_view_content_pkey PRIMARY KEY ("ID");


--
-- Name: campaign_categories campaign_categories_pkey; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_categories
    ADD CONSTRAINT campaign_categories_pkey PRIMARY KEY ("ID");


--
-- Name: campaign_category_relations campaign_category_relations_pkey; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_category_relations
    ADD CONSTRAINT campaign_category_relations_pkey PRIMARY KEY ("campaignID", "categoryID");


--
-- Name: campaign_updates campaign_updates_pkey; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_updates
    ADD CONSTRAINT campaign_updates_pkey PRIMARY KEY ("ID");


--
-- Name: campaigns campaigns_pkey; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaigns
    ADD CONSTRAINT campaigns_pkey PRIMARY KEY ("ID");


--
-- Name: campaigns campaigns_productID_key; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaigns
    ADD CONSTRAINT "campaigns_productID_key" UNIQUE ("productID");


--
-- Name: contributions contributions_pkey; Type: CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.contributions
    ADD CONSTRAINT contributions_pkey PRIMARY KEY ("ID");


--
-- Name: hdb_action_log hdb_action_log_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_action_log
    ADD CONSTRAINT hdb_action_log_pkey PRIMARY KEY (id);


--
-- Name: hdb_cron_event_invocation_logs hdb_cron_event_invocation_logs_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_cron_event_invocation_logs
    ADD CONSTRAINT hdb_cron_event_invocation_logs_pkey PRIMARY KEY (id);


--
-- Name: hdb_cron_events hdb_cron_events_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_cron_events
    ADD CONSTRAINT hdb_cron_events_pkey PRIMARY KEY (id);


--
-- Name: hdb_metadata hdb_metadata_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_metadata
    ADD CONSTRAINT hdb_metadata_pkey PRIMARY KEY (id);


--
-- Name: hdb_metadata hdb_metadata_resource_version_key; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_metadata
    ADD CONSTRAINT hdb_metadata_resource_version_key UNIQUE (resource_version);


--
-- Name: hdb_scheduled_event_invocation_logs hdb_scheduled_event_invocation_logs_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_scheduled_event_invocation_logs
    ADD CONSTRAINT hdb_scheduled_event_invocation_logs_pkey PRIMARY KEY (id);


--
-- Name: hdb_scheduled_events hdb_scheduled_events_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_scheduled_events
    ADD CONSTRAINT hdb_scheduled_events_pkey PRIMARY KEY (id);


--
-- Name: hdb_schema_notifications hdb_schema_notifications_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_schema_notifications
    ADD CONSTRAINT hdb_schema_notifications_pkey PRIMARY KEY (id);


--
-- Name: hdb_version hdb_version_pkey; Type: CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_version
    ADD CONSTRAINT hdb_version_pkey PRIMARY KEY (hasura_uuid);


--
-- Name: clicks clicks_pkey; Type: CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.clicks
    ADD CONSTRAINT clicks_pkey PRIMARY KEY (id);


--
-- Name: details details_pkey; Type: CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.details
    ADD CONSTRAINT details_pkey PRIMARY KEY (id);


--
-- Name: details details_productID_key; Type: CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.details
    ADD CONSTRAINT "details_productID_key" UNIQUE ("productID");


--
-- Name: google google_pkey; Type: CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.google
    ADD CONSTRAINT google_pkey PRIMARY KEY ("ID");


--
-- Name: meta meta_pkey; Type: CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.meta
    ADD CONSTRAINT meta_pkey PRIMARY KEY ("ID");


--
-- Name: tiktok tiktok_pkey; Type: CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.tiktok
    ADD CONSTRAINT tiktok_pkey PRIMARY KEY ("ID");


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.users
    ADD CONSTRAINT users_pkey PRIMARY KEY ("ID");


--
-- Name: account_inquiries account_inquiries_inquiry_key_key; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.account_inquiries
    ADD CONSTRAINT account_inquiries_inquiry_key_key UNIQUE (inquiry_key);


--
-- Name: account_inquiries account_inquiries_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.account_inquiries
    ADD CONSTRAINT account_inquiries_pkey PRIMARY KEY ("ID");


--
-- Name: bank_accounts bank_accounts_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.bank_accounts
    ADD CONSTRAINT bank_accounts_pkey PRIMARY KEY ("ID");


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY ("ID");


--
-- Name: otps otps_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.otps
    ADD CONSTRAINT otps_pkey PRIMARY KEY ("ID");


--
-- Name: otps otps_withdrawalRequestID_key; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.otps
    ADD CONSTRAINT "otps_withdrawalRequestID_key" UNIQUE ("withdrawalRequestID");


--
-- Name: subscriptions subscription_plans_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.subscriptions
    ADD CONSTRAINT subscription_plans_pkey PRIMARY KEY ("ID");


--
-- Name: withdrawals withdrawal_requests_pkey; Type: CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.withdrawals
    ADD CONSTRAINT withdrawal_requests_pkey PRIMARY KEY ("ID");


--
-- Name: discord discord_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.discord
    ADD CONSTRAINT discord_pkey PRIMARY KEY ("ID");


--
-- Name: email email_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.email
    ADD CONSTRAINT email_pkey PRIMARY KEY ("ID");


--
-- Name: service_fees service_fees_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.service_fees
    ADD CONSTRAINT service_fees_pkey PRIMARY KEY ("ID");


--
-- Name: social_links social_links_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.social_links
    ADD CONSTRAINT social_links_pkey PRIMARY KEY ("ID");


--
-- Name: user_metrics user_metrics_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.user_metrics
    ADD CONSTRAINT user_metrics_pkey PRIMARY KEY ("followersCount");


--
-- Name: user_profiles user_profiles_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.user_profiles
    ADD CONSTRAINT user_profiles_pkey PRIMARY KEY ("ID");


--
-- Name: user_profiles user_profiles_userID_key; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.user_profiles
    ADD CONSTRAINT "user_profiles_userID_key" UNIQUE ("userID");


--
-- Name: whatsapp whatsapp_ID_key; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.whatsapp
    ADD CONSTRAINT "whatsapp_ID_key" UNIQUE ("ID");


--
-- Name: whatsapp whatsapp_pkey; Type: CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.whatsapp
    ADD CONSTRAINT whatsapp_pkey PRIMARY KEY ("ID", "userID");


--
-- Name: answers answers_pkey; Type: CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.answers
    ADD CONSTRAINT answers_pkey PRIMARY KEY ("ID");


--
-- Name: questions questions_pkey; Type: CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.questions
    ADD CONSTRAINT questions_pkey PRIMARY KEY ("ID");


--
-- Name: referrals referrals_pkey; Type: CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrals
    ADD CONSTRAINT referrals_pkey PRIMARY KEY ("userID");


--
-- Name: referrers referrers_lowercaseCode_key; Type: CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrers
    ADD CONSTRAINT "referrers_lowercaseCode_key" UNIQUE ("lowercaseCode");


--
-- Name: referrers referrers_pkey; Type: CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrers
    ADD CONSTRAINT referrers_pkey PRIMARY KEY ("ID");


--
-- Name: requests requests_pkey; Type: CONSTRAINT; Schema: requests; Owner: postgres
--

ALTER TABLE ONLY requests.requests
    ADD CONSTRAINT requests_pkey PRIMARY KEY ("ID");


--
-- Name: responses responses_pkey; Type: CONSTRAINT; Schema: requests; Owner: postgres
--

ALTER TABLE ONLY requests.responses
    ADD CONSTRAINT responses_pkey PRIMARY KEY ("ID");


--
-- Name: categories categories_pkey; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.categories
    ADD CONSTRAINT categories_pkey PRIMARY KEY (value);


--
-- Name: categories categories_value_key; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.categories
    ADD CONSTRAINT categories_value_key UNIQUE (value);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.products
    ADD CONSTRAINT products_pkey PRIMARY KEY ("ID");


--
-- Name: store_categories store_categories_pkey; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.store_categories
    ADD CONSTRAINT store_categories_pkey PRIMARY KEY ("storeID", category);


--
-- Name: stores stores_pkey; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.stores
    ADD CONSTRAINT stores_pkey PRIMARY KEY ("ID");


--
-- Name: stores stores_slug_key; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.stores
    ADD CONSTRAINT stores_slug_key UNIQUE (slug);


--
-- Name: theme theme_pkey; Type: CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.theme
    ADD CONSTRAINT theme_pkey PRIMARY KEY ("ID");


--
-- Name: tips tips_pkey; Type: CONSTRAINT; Schema: tips; Owner: postgres
--

ALTER TABLE ONLY tips.tips
    ADD CONSTRAINT tips_pkey PRIMARY KEY ("ID");


--
-- Name: product_clicks_date; Type: INDEX; Schema: analytics; Owner: postgres
--

CREATE INDEX product_clicks_date ON analytics.product_clicks USING btree (date);


--
-- Name: product_purchases_date; Type: INDEX; Schema: analytics; Owner: postgres
--

CREATE INDEX product_purchases_date ON analytics.product_purchases USING btree (date);


--
-- Name: product_views_date; Type: INDEX; Schema: analytics; Owner: postgres
--

CREATE INDEX product_views_date ON analytics.product_views USING btree (date);


--
-- Name: calendar_bookings_payment_order_id_uq; Type: INDEX; Schema: calendar; Owner: postgres
--

CREATE UNIQUE INDEX calendar_bookings_payment_order_id_uq ON calendar.bookings USING btree ("paymentOrderID") WHERE ("paymentOrderID" IS NOT NULL);


--
-- Name: pay_per_view_content_product_id; Type: INDEX; Schema: content; Owner: postgres
--

CREATE UNIQUE INDEX pay_per_view_content_product_id ON content.pay_per_view_content USING btree ("productID");


--
-- Name: fundraising_contributions_payment_order_id_uq; Type: INDEX; Schema: fundraising; Owner: postgres
--

CREATE UNIQUE INDEX fundraising_contributions_payment_order_id_uq ON fundraising.contributions USING btree ("paymentOrderID") WHERE ("paymentOrderID" IS NOT NULL);


--
-- Name: hdb_cron_event_invocation_event_id; Type: INDEX; Schema: hdb_catalog; Owner: postgres
--

CREATE INDEX hdb_cron_event_invocation_event_id ON hdb_catalog.hdb_cron_event_invocation_logs USING btree (event_id);


--
-- Name: hdb_cron_event_status; Type: INDEX; Schema: hdb_catalog; Owner: postgres
--

CREATE INDEX hdb_cron_event_status ON hdb_catalog.hdb_cron_events USING btree (status);


--
-- Name: hdb_cron_events_unique_scheduled; Type: INDEX; Schema: hdb_catalog; Owner: postgres
--

CREATE UNIQUE INDEX hdb_cron_events_unique_scheduled ON hdb_catalog.hdb_cron_events USING btree (trigger_name, scheduled_time) WHERE (status = 'scheduled'::text);


--
-- Name: hdb_scheduled_event_status; Type: INDEX; Schema: hdb_catalog; Owner: postgres
--

CREATE INDEX hdb_scheduled_event_status ON hdb_catalog.hdb_scheduled_events USING btree (status);


--
-- Name: hdb_version_one_row; Type: INDEX; Schema: hdb_catalog; Owner: postgres
--

CREATE UNIQUE INDEX hdb_version_one_row ON hdb_catalog.hdb_version USING btree (((version IS NOT NULL)));


--
-- Name: qna_questions_payment_order_id_uq; Type: INDEX; Schema: qna; Owner: postgres
--

CREATE UNIQUE INDEX qna_questions_payment_order_id_uq ON qna.questions USING btree ("paymentOrderID") WHERE ("paymentOrderID" IS NOT NULL);


--
-- Name: category_index; Type: INDEX; Schema: store; Owner: postgres
--

CREATE INDEX category_index ON store.store_categories USING btree (category);


--
-- Name: storeID_index; Type: INDEX; Schema: store; Owner: postgres
--

CREATE INDEX "storeID_index" ON store.store_categories USING btree ("storeID");


--
-- Name: tips_tips_payment_order_id_uq; Type: INDEX; Schema: tips; Owner: postgres
--

CREATE UNIQUE INDEX tips_tips_payment_order_id_uq ON tips.tips USING btree ("paymentOrderID") WHERE ("paymentOrderID" IS NOT NULL);


--
-- Name: availability set_calendar_availability_updated_at; Type: TRIGGER; Schema: calendar; Owner: postgres
--

CREATE TRIGGER set_calendar_availability_updated_at BEFORE UPDATE ON calendar.availability FOR EACH ROW EXECUTE FUNCTION calendar.set_current_timestamp_updated_at();


--
-- Name: TRIGGER set_calendar_availability_updated_at ON availability; Type: COMMENT; Schema: calendar; Owner: postgres
--

COMMENT ON TRIGGER set_calendar_availability_updated_at ON calendar.availability IS 'trigger to set value of column "updated_at" to current timestamp on row update';


--
-- Name: users set_oauth_users_updated_at; Type: TRIGGER; Schema: oauth; Owner: postgres
--

CREATE TRIGGER set_oauth_users_updated_at BEFORE UPDATE ON oauth.users FOR EACH ROW EXECUTE FUNCTION oauth.set_current_timestamp_updated_at();


--
-- Name: TRIGGER set_oauth_users_updated_at ON users; Type: COMMENT; Schema: oauth; Owner: postgres
--

COMMENT ON TRIGGER set_oauth_users_updated_at ON oauth.users IS 'trigger to set value of column "updated_at" to current timestamp on row update';


--
-- Name: products set_store_products_updatedAt; Type: TRIGGER; Schema: store; Owner: postgres
--

CREATE TRIGGER "set_store_products_updatedAt" BEFORE UPDATE ON store.products FOR EACH ROW EXECUTE FUNCTION store."set_current_timestamp_updatedAt"();


--
-- Name: TRIGGER "set_store_products_updatedAt" ON products; Type: COMMENT; Schema: store; Owner: postgres
--

COMMENT ON TRIGGER "set_store_products_updatedAt" ON store.products IS 'trigger to set value of column "updatedAt" to current timestamp on row update';


--
-- Name: stores set_store_stores_updatedAt; Type: TRIGGER; Schema: store; Owner: postgres
--

CREATE TRIGGER "set_store_stores_updatedAt" BEFORE UPDATE ON store.stores FOR EACH ROW EXECUTE FUNCTION store."set_current_timestamp_updatedAt"();


--
-- Name: TRIGGER "set_store_stores_updatedAt" ON stores; Type: COMMENT; Schema: store; Owner: postgres
--

COMMENT ON TRIGGER "set_store_stores_updatedAt" ON store.stores IS 'trigger to set value of column "updatedAt" to current timestamp on row update';


--
-- Name: daily_store_metrics daily_store_metrics_creatorID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.daily_store_metrics
    ADD CONSTRAINT "daily_store_metrics_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: monthly_store_metrics monthly_store_metrics_creatorID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.monthly_store_metrics
    ADD CONSTRAINT "monthly_store_metrics_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: product_clicks product_clicks_productID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_clicks
    ADD CONSTRAINT "product_clicks_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: product_purchases product_purchases_productID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_purchases
    ADD CONSTRAINT "product_purchases_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: product_views product_views_productID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.product_views
    ADD CONSTRAINT "product_views_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: store_metrics store_metrics_storeid_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.store_metrics
    ADD CONSTRAINT store_metrics_storeid_fkey FOREIGN KEY ("storeID") REFERENCES store.stores("ID");


--
-- Name: store_views store_views_storeID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.store_views
    ADD CONSTRAINT "store_views_storeID_fkey" FOREIGN KEY ("storeID") REFERENCES store.stores("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: weekly_store_metrics weekly_store_metrics_creatorID_fkey; Type: FK CONSTRAINT; Schema: analytics; Owner: postgres
--

ALTER TABLE ONLY analytics.weekly_store_metrics
    ADD CONSTRAINT "weekly_store_metrics_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: balance_history balance_history_user_id_fkey; Type: FK CONSTRAINT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.balance_history
    ADD CONSTRAINT balance_history_user_id_fkey FOREIGN KEY (user_id) REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: user_balance user_balance_user_id_fkey; Type: FK CONSTRAINT; Schema: balance; Owner: postgres
--

ALTER TABLE ONLY balance.user_balance
    ADD CONSTRAINT user_balance_user_id_fkey FOREIGN KEY (user_id) REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: availability availability_productID_fkey; Type: FK CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.availability
    ADD CONSTRAINT "availability_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: bookings bookings_productID_fkey; Type: FK CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.bookings
    ADD CONSTRAINT "bookings_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: bookings bookings_userID_fkey; Type: FK CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.bookings
    ADD CONSTRAINT "bookings_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: exceptions exceptions_productID_fkey; Type: FK CONSTRAINT; Schema: calendar; Owner: postgres
--

ALTER TABLE ONLY calendar.exceptions
    ADD CONSTRAINT "exceptions_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: course_details course_details_productid_fkey; Type: FK CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.course_details
    ADD CONSTRAINT course_details_productid_fkey FOREIGN KEY ("productID") REFERENCES store.stores("ID");


--
-- Name: course_sections course_sections_courseid_fkey; Type: FK CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.course_sections
    ADD CONSTRAINT course_sections_courseid_fkey FOREIGN KEY ("courseID") REFERENCES content.course_details("ID");


--
-- Name: pay_per_view_content pay_per_view_content_productID_fkey; Type: FK CONSTRAINT; Schema: content; Owner: postgres
--

ALTER TABLE ONLY content.pay_per_view_content
    ADD CONSTRAINT "pay_per_view_content_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: campaign_category_relations campaign_category_relations_campaignID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_category_relations
    ADD CONSTRAINT "campaign_category_relations_campaignID_fkey" FOREIGN KEY ("campaignID") REFERENCES fundraising.campaigns("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: campaign_category_relations campaign_category_relations_categoryID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_category_relations
    ADD CONSTRAINT "campaign_category_relations_categoryID_fkey" FOREIGN KEY ("categoryID") REFERENCES fundraising.campaign_categories("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: campaign_updates campaign_updates_campaignID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaign_updates
    ADD CONSTRAINT "campaign_updates_campaignID_fkey" FOREIGN KEY ("campaignID") REFERENCES fundraising.campaigns("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: campaigns campaigns_creatorID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaigns
    ADD CONSTRAINT "campaigns_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: campaigns campaigns_productID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.campaigns
    ADD CONSTRAINT "campaigns_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: contributions contributions_campaignID_fkey; Type: FK CONSTRAINT; Schema: fundraising; Owner: postgres
--

ALTER TABLE ONLY fundraising.contributions
    ADD CONSTRAINT "contributions_campaignID_fkey" FOREIGN KEY ("campaignID") REFERENCES fundraising.campaigns("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: hdb_cron_event_invocation_logs hdb_cron_event_invocation_logs_event_id_fkey; Type: FK CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_cron_event_invocation_logs
    ADD CONSTRAINT hdb_cron_event_invocation_logs_event_id_fkey FOREIGN KEY (event_id) REFERENCES hdb_catalog.hdb_cron_events(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: hdb_scheduled_event_invocation_logs hdb_scheduled_event_invocation_logs_event_id_fkey; Type: FK CONSTRAINT; Schema: hdb_catalog; Owner: postgres
--

ALTER TABLE ONLY hdb_catalog.hdb_scheduled_event_invocation_logs
    ADD CONSTRAINT hdb_scheduled_event_invocation_logs_event_id_fkey FOREIGN KEY (event_id) REFERENCES hdb_catalog.hdb_scheduled_events(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: clicks clicks_creatorID_fkey; Type: FK CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.clicks
    ADD CONSTRAINT "clicks_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: clicks clicks_linkID_fkey; Type: FK CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.clicks
    ADD CONSTRAINT "clicks_linkID_fkey" FOREIGN KEY ("linkID") REFERENCES link.details(id) ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: details details_productID_fkey; Type: FK CONSTRAINT; Schema: link; Owner: postgres
--

ALTER TABLE ONLY link.details
    ADD CONSTRAINT "details_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: google google_userID_fkey; Type: FK CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.google
    ADD CONSTRAINT "google_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: meta meta_userID_fkey; Type: FK CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.meta
    ADD CONSTRAINT "meta_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: tiktok tiktok_userID_fkey; Type: FK CONSTRAINT; Schema: oauth; Owner: postgres
--

ALTER TABLE ONLY oauth.tiktok
    ADD CONSTRAINT "tiktok_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: account_inquiries account_inquiries_userID_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.account_inquiries
    ADD CONSTRAINT "account_inquiries_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: bank_accounts bank_accounts_userID_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.bank_accounts
    ADD CONSTRAINT "bank_accounts_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: orders orders_creatorID_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.orders
    ADD CONSTRAINT "orders_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: orders orders_productid_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.orders
    ADD CONSTRAINT orders_productid_fkey FOREIGN KEY ("productID") REFERENCES store.products("ID");


--
-- Name: otps otps_userID_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.otps
    ADD CONSTRAINT "otps_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: subscriptions subscription_plans_storeid_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.subscriptions
    ADD CONSTRAINT subscription_plans_storeid_fkey FOREIGN KEY ("storeID") REFERENCES store.stores("ID");


--
-- Name: withdrawals withdrawals_bankAccountID_fkey; Type: FK CONSTRAINT; Schema: payments; Owner: postgres
--

ALTER TABLE ONLY payments.withdrawals
    ADD CONSTRAINT "withdrawals_bankAccountID_fkey" FOREIGN KEY ("bankAccountID") REFERENCES payments.bank_accounts("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: discord discord_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.discord
    ADD CONSTRAINT "discord_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: email email_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.email
    ADD CONSTRAINT "email_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: service_fees service_fees_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.service_fees
    ADD CONSTRAINT "service_fees_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE CASCADE;


--
-- Name: social_links social_links_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.social_links
    ADD CONSTRAINT "social_links_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: user_profiles user_profiles_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.user_profiles
    ADD CONSTRAINT "user_profiles_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: whatsapp whatsapp_userID_fkey; Type: FK CONSTRAINT; Schema: profile; Owner: postgres
--

ALTER TABLE ONLY profile.whatsapp
    ADD CONSTRAINT "whatsapp_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: answers answers_creatorID_fkey; Type: FK CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.answers
    ADD CONSTRAINT "answers_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: answers answers_questionID_fkey; Type: FK CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.answers
    ADD CONSTRAINT "answers_questionID_fkey" FOREIGN KEY ("questionID") REFERENCES qna.questions("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: questions questions_creatorID_fkey; Type: FK CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.questions
    ADD CONSTRAINT "questions_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: questions questions_productID_fkey; Type: FK CONSTRAINT; Schema: qna; Owner: postgres
--

ALTER TABLE ONLY qna.questions
    ADD CONSTRAINT "questions_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: referrals referrals_referrerID_fkey; Type: FK CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrals
    ADD CONSTRAINT "referrals_referrerID_fkey" FOREIGN KEY ("referrerID") REFERENCES referrals.referrers("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: referrals referrals_userID_fkey; Type: FK CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrals
    ADD CONSTRAINT "referrals_userID_fkey" FOREIGN KEY ("userID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: referrers referrers_ID_fkey; Type: FK CONSTRAINT; Schema: referrals; Owner: postgres
--

ALTER TABLE ONLY referrals.referrers
    ADD CONSTRAINT "referrers_ID_fkey" FOREIGN KEY ("ID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: requests requests_creatorID_fkey; Type: FK CONSTRAINT; Schema: requests; Owner: postgres
--

ALTER TABLE ONLY requests.requests
    ADD CONSTRAINT "requests_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: requests requests_productID_fkey; Type: FK CONSTRAINT; Schema: requests; Owner: postgres
--

ALTER TABLE ONLY requests.requests
    ADD CONSTRAINT "requests_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: responses responses_requestID_fkey; Type: FK CONSTRAINT; Schema: requests; Owner: postgres
--

ALTER TABLE ONLY requests.responses
    ADD CONSTRAINT "responses_requestID_fkey" FOREIGN KEY ("requestID") REFERENCES requests.requests("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: products products_storeid_fkey; Type: FK CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.products
    ADD CONSTRAINT products_storeid_fkey FOREIGN KEY ("storeID") REFERENCES store.stores("ID");


--
-- Name: store_categories store_categories_storeID_fkey; Type: FK CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.store_categories
    ADD CONSTRAINT "store_categories_storeID_fkey" FOREIGN KEY ("storeID") REFERENCES store.stores("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: stores stores_creatorID_fkey; Type: FK CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.stores
    ADD CONSTRAINT "stores_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: stores stores_themeID_fkey; Type: FK CONSTRAINT; Schema: store; Owner: postgres
--

ALTER TABLE ONLY store.stores
    ADD CONSTRAINT "stores_themeID_fkey" FOREIGN KEY ("themeID") REFERENCES store.theme("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: tips tips_creatorID_fkey; Type: FK CONSTRAINT; Schema: tips; Owner: postgres
--

ALTER TABLE ONLY tips.tips
    ADD CONSTRAINT "tips_creatorID_fkey" FOREIGN KEY ("creatorID") REFERENCES oauth.users("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- Name: tips tips_productID_fkey; Type: FK CONSTRAINT; Schema: tips; Owner: postgres
--

ALTER TABLE ONLY tips.tips
    ADD CONSTRAINT "tips_productID_fkey" FOREIGN KEY ("productID") REFERENCES store.products("ID") ON UPDATE RESTRICT ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

